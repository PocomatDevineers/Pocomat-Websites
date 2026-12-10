// Form submissions from the public website. Model names match the old API.
// Additions: `read` on applications and seat bookings (contacts already had
// it), seat booking type "consultation", and a new model for quote requests.
import mongoose, { Schema } from "mongoose";

const model = (name: string, schema: Schema) =>
  mongoose.models[name] || mongoose.model(name, schema);

const contactSchema = () =>
  new Schema(
    {
      name: { type: String, required: true },
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
      subject: { type: String, required: true },
      message: { type: String, required: true },
      read: { type: Boolean, default: false },
    },
    { timestamps: true },
  );

const enrollmentSchema = () =>
  new Schema(
    {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },
      email: { type: String, required: true },
      address: { type: String, required: true },
      qualification: { type: String, required: true },
      course: { type: String, required: true },
      preferredTime: { type: String, required: true },
      guardianName: { type: String, default: "" },
      notes: { type: String, default: "" },
      status: {
        type: String,
        default: "pending",
        enum: ["pending", "accepted", "rejected"],
      },
      rejectedAt: { type: Date, default: null },
    },
    { timestamps: true },
  );

export const CAContact = model("ComputerAcademyContact", contactSchema());
export const WDContact = model("WebDevineersContact", contactSchema());

export const CAEnrollment = model("ComputerAcademyEnrollment", enrollmentSchema());
export const WDEnrollment = model("WebDevineersEnrollment", enrollmentSchema());

export const AbroadContact = model(
  "AbroadContact",
  new Schema(
    {
      name: { type: String, required: true },
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
      location: { type: String, default: "" },
      age: { type: String, default: "" },
      subject: { type: String, default: "Abroad Study Inquiry" },
      message: { type: String, required: true },
      read: { type: Boolean, default: false },
    },
    { timestamps: true },
  ),
);

export const AbroadApplication = model(
  "AbroadApplication",
  new Schema(
    {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },
      email: { type: String, required: true },
      qualification: { type: String, required: true },
      gpa: { type: String, default: "" },
      completionYear: { type: String, default: "" },
      destination: { type: String, default: "" },
      intake: { type: String, default: "" },
      englishTest: { type: String, default: "" },
      testType: { type: String, default: "" },
      score: { type: String, default: "" },
      agreeToContact: { type: Boolean, default: false },
      read: { type: Boolean, default: false },
    },
    { timestamps: true },
  ),
);

export const AbroadSeatBooking = model(
  "AbroadSeatBooking",
  new Schema(
    {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },
      email: { type: String, default: "" },
      location: { type: String, default: "" },
      preferredBatch: { type: String, default: "Morning" },
      course: { type: String, required: true },
      type: {
        type: String,
        enum: ["language", "test-prep", "consultation"],
        required: true,
      },
      message: { type: String, default: "" },
      read: { type: Boolean, default: false },
    },
    { timestamps: true },
  ),
);

export const WDQuote = model(
  "WebDevineersQuote",
  new Schema(
    {
      fullName: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      service: { type: String, required: true },
      budget: { type: String, required: true },
      timeline: { type: String, required: true },
      details: { type: String, required: true },
      read: { type: Boolean, default: false },
    },
    { timestamps: true },
  ),
);
