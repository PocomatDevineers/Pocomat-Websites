// Stores uploaded images and PDFs.
//  - With Cloudinary settings: uploads to Cloudinary (one folder per section).
//  - Without them, in development: saves into data/uploads and serves /uploads/...
//  - Without them, in production: refuses with a clear 503 error.
import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";
import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Config } from "../config.js";
import type { Section } from "../sections.js";

export const MEDIA_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/pdf",
] as const;
export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

const FOLDER: Record<Section, string> = {
  academy: "Pocomat Computer Academy",
  devineers: "Pocomat Web Devineers",
  study: "Pocomat Abroad Study",
};

// Checks the first bytes of the file, so a renamed .exe cannot pass as a .png.
export function fileExtension(bytes: Buffer, type: string | undefined) {
  if (!Buffer.isBuffer(bytes) || bytes.length <= 12) return null;
  if (
    type === "image/png" &&
    bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  )
    return ".png";
  if (type === "image/jpeg" && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255)
    return ".jpg";
  if (
    type === "image/webp" &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP"
  )
    return ".webp";
  if (type === "application/pdf" && bytes.toString("ascii", 0, 5) === "%PDF-")
    return ".pdf";
  return null;
}

export const cleanName = (name: string) =>
  name.replace(/[^a-zA-Z0-9_. -]/g, "").slice(0, 120) || "upload";

export interface StoredFile {
  url: string;
  publicId: string;
  storage: "cloudinary" | "local";
}

export function createMediaStore(config: Config) {
  const c = config.cloudinary;
  const useCloudinary = !!(c.cloudName && c.apiKey && c.apiSecret);
  if (useCloudinary)
    cloudinary.config({
      cloud_name: c.cloudName,
      api_key: c.apiKey,
      api_secret: c.apiSecret,
      secure: true,
      ...(c.uploadPrefix ? { upload_prefix: c.uploadPrefix } : {}),
    });
  return {
    storage: useCloudinary ? "cloudinary" : config.production ? "none" : "local",
    async store(
      bytes: Buffer,
      type: string,
      ext: string,
      name: string,
      section: Section,
    ): Promise<StoredFile> {
      if (useCloudinary) {
        const pdf = type === "application/pdf";
        const base = cleanName(name).replace(/\.[^/.]+$/, "").replace(/\s+/g, "-");
        const result = await new Promise<UploadApiResponse>((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              folder: FOLDER[section],
              // PDFs are stored as "raw" files; raw files need the extension in their id.
              resource_type: pdf ? "raw" : "image",
              public_id: `${Date.now()}-${base}${pdf ? ".pdf" : ""}`,
              overwrite: false,
            },
            (error, response) =>
              error || !response
                ? reject(
                    Object.assign(
                      new Error(
                        "Cloudinary upload failed: " +
                          (error?.message || "no response"),
                      ),
                      { status: 502 },
                    ),
                  )
                : resolve(response),
          );
          stream.end(bytes);
        });
        return {
          url: result.secure_url,
          publicId: result.public_id,
          storage: "cloudinary",
        };
      }
      if (config.production)
        throw Object.assign(
          new Error(
            "File uploads are not configured. Set the Cloudinary settings on the server.",
          ),
          { status: 503 },
        );
      const file = randomUUID() + ext;
      await mkdir(config.mediaDir, { recursive: true });
      await writeFile(path.join(config.mediaDir, file), bytes, { mode: 0o600 });
      return { url: "/uploads/" + file, publicId: "", storage: "local" };
    },
    // Deletes a stored file (used when a photo is replaced or its item deleted).
    async remove(file: { url: string; publicId: string; storage: string; type: string }) {
      if (file.storage === "cloudinary") {
        if (!useCloudinary || !file.publicId) return;
        const result = await cloudinary.uploader.destroy(file.publicId, {
          resource_type: file.type === "application/pdf" ? "raw" : "image",
          invalidate: true,
        });
        // "not found" means it is already gone, which is fine.
        if (result?.result !== "ok" && result?.result !== "not found")
          throw new Error("Cloudinary delete failed: " + (result?.result || "no response"));
        return;
      }
      // Local files: only names inside the uploads folder, never a path from outside it.
      await unlink(path.join(config.mediaDir, path.basename(file.url))).catch((e) => {
        if (e.code !== "ENOENT") throw e;
      });
    },
  };
}
export type MediaStore = ReturnType<typeof createMediaStore>;
