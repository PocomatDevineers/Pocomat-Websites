// Students, certificates and admin accounts. Model names match the old API.
import mongoose, { Schema } from "mongoose";

const model = (name: string, schema: Schema) =>
  mongoose.models[name] || mongoose.model(name, schema);

const studentSchema = () =>
  new Schema(
    {
      name: { type: String, required: true },
      dob: { type: String, default: "" },
      symbolNo: { type: String, default: "" },
      registrationNo: { type: String, default: "" },
      program: { type: String, default: "" },
      imageUrl: { type: String, default: "" },
      verified: { type: Boolean, default: false },
    },
    { timestamps: true },
  );

export const CAStudent = model("ComputerAcademyStudent", studentSchema());
export const WDStudent = model("WebDevineersStudent", studentSchema());

export const CACertificate = model(
  "ComputerAcademyCertificate",
  new Schema(
    {
      certificateCode: { type: String, required: true, unique: true },
      studentName: { type: String, required: true },
      course: { type: String, required: true },
      issueDate: { type: String, default: "" },
      nepaliDate: { type: String, required: true },
      nepaliStartDate: { type: String, default: "" },
      nepaliEndDate: { type: String, default: "" },
      startDate: { type: String, default: "" },
      endDate: { type: String, default: "" },
      description: { type: String, default: "" },
      photoUrl: { type: String, default: "" },
      status: { type: String, default: "Verified", enum: ["Verified", "Revoked"] },
    },
    { timestamps: true },
  ),
);

// Admins sign in with an emailed code, so a password is no longer needed.
// Old accounts still have a password hash; `select: false` keeps it out of
// every query result.
const adminSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, select: false },
    role: { type: String, enum: ["super-admin", "admin"], default: "admin" },
    sections: [{ type: String, enum: ["ca", "abroad", "wd"] }],
  },
  { timestamps: true },
);
export const Admin = model("Admin", adminSchema);

const adminSessionSchema = new Schema({
  tokenHash: { type: String, required: true, unique: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  section: { type: String, required: true, enum: ["academy", "study", "devineers"] },
  csrf: { type: String, required: true },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
});
export const AdminSessionDoc = model("AdminSession", adminSessionSchema);
