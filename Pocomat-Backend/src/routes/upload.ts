// /api/upload (old API endpoint): multipart upload, form field "file".
// /api/upload/multiple: form field "files", up to 10 files.
// Admin only. Files go to Cloudinary (same rules as /api/admin/media).
import { Router, type NextFunction, type Request, type Response } from "express";
import multer from "multer";
import type { Gate } from "../lib/gate.js";
import { logAction } from "../lib/notify.js";
import { cleanName, fileExtension, MAX_UPLOAD_BYTES, type MediaStore } from "../lib/media.js";
import { Media } from "../models/cms.js";

export function uploadRouter(deps: { gate: Gate; media: MediaStore }) {
  const router = Router();
  const parse = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: MAX_UPLOAD_BYTES, files: 10 },
  });
  router.use(deps.gate.requireAdmin());

  async function save(file: Express.Multer.File, res: Response) {
    const ext = fileExtension(file.buffer, file.mimetype);
    if (!ext)
      throw Object.assign(new Error(`${file.originalname}: upload a valid JPG, PNG, WebP or PDF file.`), {
        status: 400,
      });
    const admin = res.locals.admin;
    const name = cleanName(file.originalname);
    const stored = await deps.media.store(file.buffer, file.mimetype, ext, name, admin.section);
    await Media.create({ ...stored, name, type: file.mimetype, bytes: file.size, section: admin.section });
    await logAction(admin, "Uploaded " + name);
    return { url: stored.url, publicId: stored.publicId, originalName: file.originalname };
  }

  router.post("/", parse.single("file"), async (req, res) => {
    if (!req.file) return void res.status(400).json({ message: "No file uploaded" });
    res.json(await save(req.file, res));
  });
  router.post("/multiple", parse.array("files", 10), async (req, res) => {
    const files = (req.files as Express.Multer.File[] | undefined) || [];
    if (!files.length) return void res.status(400).json({ message: "No files uploaded" });
    const results = [];
    for (const file of files) results.push(await save(file, res));
    res.json(results);
  });

  router.use((error: any, _req: Request, res: Response, next: NextFunction) => {
    if (error?.name === "MulterError")
      return void res
        .status(400)
        .json({ message: error.code === "LIMIT_FILE_SIZE" ? "File too large (8 MB maximum)." : error.message });
    next(error);
  });
  return router;
}
