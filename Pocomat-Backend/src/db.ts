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

// true while MongoDB is connected (readyState 1).
export const databaseReady = () => mongoose.connection.readyState === 1;

// What to do when the connection fails, in plain words.
export function connectionHint(message: string) {
  if (/whitelist|IP address|access list/i.test(message))
    return "Fix: MongoDB Atlas > Network Access > Add IP Address > Add Current IP Address (wait 1-2 minutes).";
  if (/auth|password|credential/i.test(message))
    return "Fix: check the user name and password in MONGO_URI (.env).";
  if (/ENOTFOUND|querySrv|ECONNREFUSED|ETIMEDOUT|getaddrinfo/i.test(message))
    return "Fix: check your internet connection and the host name in MONGO_URI (.env). For a local database, start MongoDB first.";
  return "Fix: check MONGO_URI in .env.";
}
