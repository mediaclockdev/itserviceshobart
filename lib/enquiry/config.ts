import { services } from "@/content/services";

// Shared by the enquiry form and its Server Action, so both accept the same values.

/** Sub-services with their own page, listed after their parent service. */
const subPages: Record<string, string[]> = {
  "mobile-app-development": ["iOS App Development", "Android App Development", "Cross-Platform App Development"],
  "web-development": ["Website Development", "Web Application Development", "eCommerce Development"],
  "digital-marketing": ["SEO Services", "Performance Marketing", "Social Media Marketing"],
  "business-email-hosting": ["Business Email Solutions", "Web Hosting Services", "Domain Registration & Management"],
};

export const purposeOptions = [
  ...services.flatMap((s) => [s.title, ...(subPages[s.id] ?? [])]),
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
