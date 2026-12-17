// Public website content: courses, news, testimonials, downloads, team,
// services and portfolio. Model names are the same as the old API, so the
// existing MongoDB collections are reused.
// New field: `status` (draft / published / archived). Old documents have no
// status and are treated as published.
import mongoose, { Schema } from "mongoose";

const status = {
  type: String,
  enum: ["draft", "published", "archived"],
  default: "published",
};
const model = (name: string, schema: Schema) =>
  mongoose.models[name] || mongoose.model(name, schema);

const courseSchema = () =>
  new Schema(
    {
      title: { type: String, required: true },
      slug: { type: String, required: true, unique: true },
      category: { type: String, required: true },
      price: { type: String, default: "" },
      duration: { type: String, default: "" },
      certification: { type: String, default: "" },
      overview: { type: String, default: "" },
      highlights: [String],
      curriculum: [{ step: String, title: String }],
      image: { type: String, default: "" },
      rating: { type: Number, default: 0 },
      reviews: { type: Number, default: 0 },
      students: { type: String, default: "0" },
      status,
    },
    { timestamps: true },
  );

const newsSchema = () =>
  new Schema(
    {
      title: { type: String, required: true },
      description: { type: String, required: true },
      content: { type: String, default: "" },
      tag: { type: String, default: "General" },
      image: { type: String, default: "" },
      date: { type: Date, default: Date.now },
      status,
    },
    { timestamps: true },
  );

const testimonialSchema = () =>
  new Schema(
    {
      name: { type: String, required: true },
      title: { type: String, default: "" },
      image: { type: String, default: "" },
      rating: { type: Number, default: 5 },
      text: { type: String, required: true },
      status,
    },
    { timestamps: true },
  );

const downloadSchema = () =>
  new Schema(
    {
      name: { type: String, required: true },
      description: { type: String, default: "" },
      image: { type: String, default: "" },
      link: { type: String, required: true },
      status,
    },
    { timestamps: true },
  );

export const CACourse = model("ComputerAcademyCourse", courseSchema());
export const WDCourse = model("WebDevineersCourse", courseSchema());

export const CANews = model("ComputerAcademyNews", newsSchema());
export const WDNews = model("WebDevineersNews", newsSchema());
export const AbroadNews = model("AbroadNews", newsSchema());

export const CATestimonial = model("ComputerAcademyTestimonial", testimonialSchema());
export const WDTestimonial = model("WebDevineersTestimonial", testimonialSchema());
export const AbroadTestimonial = model("AbroadTestimonial", testimonialSchema());

export const CADownload = model("ComputerAcademyDownload", downloadSchema());
export const WDDownload = model("WebDevineersDownload", downloadSchema());
// New: the Abroad Study website has a downloads page, but the old API had no model for it.
export const AbroadDownload = model("AbroadDownload", downloadSchema());

const teamGroupSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
    layout: { type: String, enum: ["spotlight", "grid"], default: "grid" },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true },
);
teamGroupSchema.index({ name: 1 }, { unique: true, collation: { locale: "en", strength: 2 } });
export const TeamGroup = model("WebDevineersTeamGroup", teamGroupSchema);

const teamRoleSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    group: { type: Schema.Types.ObjectId, ref: "WebDevineersTeamGroup", required: true },
    rank: { type: Number, default: 0 },
  },
  { timestamps: true },
);
teamRoleSchema.index({ group: 1, title: 1 }, { unique: true, collation: { locale: "en", strength: 2 } });
export const TeamRole = model("WebDevineersTeamRole", teamRoleSchema);

export const WDTeamMember = model(
  "WebDevineersTeamMember",
  new Schema(
    {
      name: { type: String, required: true },
      role: { type: String, default: "" },
      roleId: { type: Schema.Types.ObjectId, ref: "WebDevineersTeamRole" },
      tier: { type: String, default: "" },
      specialization: { type: String, default: "" },
      experience: { type: String, default: "" },
      bio: { type: String, default: "" },
      skills: { type: [String], default: [] },
      image: { type: String, default: "" },
      instagram: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      github: { type: String, default: "" },
      website: { type: String, default: "" },
      email: { type: String, default: "" },
      order: { type: Number },
      featured: { type: Boolean, default: false },
      status,
    },
    { timestamps: true },
  ),
);

export const WDService = model(
  "WebDevineersService",
  new Schema(
    {
      title: { type: String, required: true },
      description: { type: String, default: "" },
      icon: { type: String, default: "FiGlobe" },
      order: { type: Number, default: 0 },
      status,
    },
    { timestamps: true },
  ),
);

export const WDPortfolio = model(
  "WebDevineersPortfolio",
  new Schema(
    {
      title: { type: String, required: true },
      category: { type: String, required: true, default: "website" },
      image: { type: String, default: "" },
      description: { type: String, default: "" },
      client: { type: String, default: "" },
      tech: { type: [String], default: [] },
      liveUrl: { type: String, default: "" },
      featured: { type: Boolean, default: false },
      order: { type: Number, default: 0 },
      status,
    },
    { timestamps: true },
  ),
);
