"use client";
import { useState } from "react";
import { message, previewSrc } from "./api";

export type Upload = (file: File) => Promise<string>;

// A link field with an "Upload" button. Uploading stores the file (Cloudinary)
// and puts its address into the field.
export function MediaField({
  label,
  value,
  onChange,
  upload,
  files = false,
  required = false,
  round = false,
  removable = false,
}: {
  label: string;
  value: string;
  onChange: (s: string) => void;
  upload: Upload;
  files?: boolean;
  required?: boolean;
  round?: boolean;
  // Shows a "Remove" button (list items; not the page editor's designed images).
  removable?: boolean;
}) {
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [broken, setBroken] = useState("");
  const what = files ? "file" : round ? "photo" : "image";
  return (
    <div className={"pc-media-field" + (round ? " pc-media-round" : "")}>
      <label>
        {label}
        <input
          value={value}
          required={required}
          onChange={(e) => onChange(e.target.value)}
          placeholder={files ? "File URL or upload a file" : "Image URL or upload an image"}
        />
      </label>
      {value && !files && (
        <div className="pc-media-preview">
          {broken === value ? (
            <span className="pc-media-missing">Preview not available</span>
          ) : (
            <img src={previewSrc(value)} alt="Selected preview" onError={() => setBroken(value)} />
          )}
        </div>
      )}
      <div className="pc-media-actions">
        <label className="pc-upload-button">
          {busy ? "Uploading…" : (value ? "Replace " : "Upload ") + what}
          <input
            type="file"
            aria-label={"Upload " + label}
            disabled={busy}
            accept={
              files
                ? "image/png,image/jpeg,image/webp,application/pdf"
                : "image/png,image/jpeg,image/webp"
            }
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setBusy(true);
              setError("");
              try {
                onChange(await upload(file));
              } catch (e) {
                setError(message(e));
              } finally {
                setBusy(false);
                e.target.value = "";
              }
            }}
          />
        </label>
        {value && removable && (
          <button type="button" className="pc-link-button" onClick={() => onChange("")}>
            Remove {what}
          </button>
        )}
      </div>
      {round && (
        <p className="pc-muted">
          JPG, PNG or WebP up to 8 MB. The website crops it into a circle around the face.
          After you save, the old photo is deleted if nothing else uses it.
        </p>
      )}
      {error && (
        <p role="alert" className="pc-form-error">
          {error}
        </p>
      )}
    </div>
  );
}
