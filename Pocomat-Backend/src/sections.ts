// The three businesses ("sections"). The admin panel uses the long names,
// the database (Admin.sections) keeps the short codes the old API used.
export type Section = "academy" | "study" | "devineers";
export type SectionCode = "ca" | "abroad" | "wd";

export const SECTIONS: Section[] = ["academy", "study", "devineers"];
export const CODE: Record<Section, SectionCode> = {
  academy: "ca",
  study: "abroad",
  devineers: "wd",
};
export const FROM_CODE: Record<SectionCode, Section> = {
  ca: "academy",
  abroad: "study",
  wd: "devineers",
};
export const SECTION_NAME: Record<Section, string> = {
  academy: "Computer Academy",
  study: "Abroad Study",
  devineers: "Web Devineers",
};
