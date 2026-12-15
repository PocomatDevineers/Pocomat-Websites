// Deletes uploaded files that nothing uses any more.
// Called after an item's photo/file is replaced or the item is deleted.
// A file is only deleted when:
//   1. it was uploaded through the admin (it is in the Media list), and
//   2. no list item or page edit still uses its address.
import mongoose from "mongoose";
import { CmsPage, Media } from "../models/cms.js";
import type { MediaStore } from "./media.js";

// Models that never hold website file addresses.
const SKIP = new Set(["Media", "Audit", "Meta", "Admin", "AdminSession", "CmsPage"]);

async function stillUsed(url: string) {
  if (await CmsPage.exists({ "fields.value": url })) return true;
  for (const name of mongoose.modelNames()) {
    if (SKIP.has(name)) continue;
    const model = mongoose.model(name);
    const paths: string[] = [];
    model.schema.eachPath((p, type) => {
      if (type.instance === "String") paths.push(p);
    });
    if (paths.length && (await model.exists({ $or: paths.map((p) => ({ [p]: url })) })))
      return true;
  }
  return false;
}

// The text values of an item (its fields), to find the file addresses in it.
export const textValues = (doc: Record<string, unknown> | null | undefined) =>
  Object.values(doc || {}).filter((v): v is string => typeof v === "string" && v.length > 0);

export async function releaseFiles(urls: string[], media: MediaStore) {
  const unique = [...new Set(urls)];
  if (!unique.length) return 0;
  let removed = 0;
  for (const file of await Media.find({ url: { $in: unique } })) {
    try {
      if (await stillUsed(file.url)) continue;
      await media.remove(file);
      await file.deleteOne();
      removed++;
    } catch (error) {
      // Cleaning up must never make the admin's save fail.
      console.error("Could not delete old file", file.url, (error as Error).message);
    }
  }
  return removed;
}
