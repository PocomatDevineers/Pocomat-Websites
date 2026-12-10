// Admin panel data that used to live in JSON files: page text overrides,
// uploaded media, the activity log and a revision counter.
import mongoose, { Schema } from "mongoose";

const model = (name: string, schema: Schema) =>
  mongoose.models[name] || mongoose.model(name, schema);

// Field ids look like "img:0:src", so they are stored as a list of
// { id, value } pairs instead of object keys.
export const CmsPage = model(
  "CmsPage",
  new Schema(
    {
      path: { type: String, required: true, unique: true },
      title: { type: String, default: "" },
      fields: [{ _id: false, id: String, value: String }],
    },
    { timestamps: true },
  ),
);

export const Media = model(
  "Media",
  new Schema(
    {
      name: { type: String, required: true },
      url: { type: String, required: true },
      publicId: { type: String, default: "" },
      storage: { type: String, enum: ["cloudinary", "local"], required: true },
      type: { type: String, required: true },
      bytes: { type: Number, required: true },
      section: { type: String, required: true },
    },
    { timestamps: true },
  ),
);

export const Audit = model(
  "Audit",
  new Schema({
    at: { type: Date, default: Date.now, index: true },
    email: { type: String, required: true },
    section: { type: String, required: true },
    action: { type: String, required: true },
  }),
);

// A single document { _id: "cms", revision }. The page editor sends the revision it
// loaded, and a save is refused if someone else saved in between.
export const Meta = model(
  "Meta",
  new Schema({ _id: String, revision: { type: Number, default: 0 } }),
);
