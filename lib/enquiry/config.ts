import { services } from "@/content/services";

// Shared by the enquiry form and its Server Action, so both accept the same values.

/** Sub-services of Mobile App Development, each with its own page. Listed after it. */
const mobileAppPages = ["iOS App Development", "Android App Development", "Cross-Platform App Development"];
/** Sub-services of Web Development, each with its own page. Listed after it. */
const webPages = ["Website Development", "Web Application Development", "eCommerce Development"];
/** Sub-services of Digital Marketing, each with its own page. Listed after it. */
const marketingPages = ["SEO Services", "Performance Marketing", "Social Media Marketing"];

export const purposeOptions = [
  ...services.flatMap((s) =>
    s.id === "mobile-app-development" ? [s.title, ...mobileAppPages] : s.id === "web-development" ? [s.title, ...webPages] : s.id === "digital-marketing" ? [s.title, ...marketingPages] : s.title,
  ),
  "General Enquiry",
].map((title) => ({
  value: title,
  label: title,
}));

/** Phone numbers are Australian. */
export const COUNTRY_CODE = "+61";

/** Hidden spam-trap field. The name is deliberately one browsers won't autofill. */
export const HONEYPOT_FIELD = "hp_check";

export const limits = { name: 100, email: 200, project: 5000 };

export type EnquiryField = "purpose" | "name" | "email" | "phone" | "project";

export type EnquiryState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<EnquiryField, string>>;
  values?: Partial<Record<EnquiryField, string>>; // echoed back so a failed submit doesn't wipe the form
};
