// MongoDB connection and one-time preparation (indexes and the revision counter).
import mongoose from "mongoose";
import "./models/content.js";
import "./models/requests.js";
import "./models/people.js";
import { Meta } from "./models/cms.js";

export async function connectDatabase(uri: string) {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  await prepareDatabase();
}

// Builds unique indexes (certificate code, course slug, admin email) before the
// first request, so duplicates are always refused.
export async function prepareDatabase() {
  // createIndexes() is safe to repeat and never removes indexes that already exist.
  await Promise.all(Object.values(mongoose.models).map((m) => m.createIndexes()));
  await Meta.updateOne({ _id: "cms" }, { $setOnInsert: { revision: 0 } }, { upsert: true });
}

export const disconnectDatabase = () => mongoose.disconnect();
