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

// Shared by the form, which checks before sending, and the server action, which checks again.
export type EnquiryData = Record<EnquiryField, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Exactly 10 digits, like 0410 576 590 or 03 6144 6433; spaces, brackets and dashes allowed.
const PHONE_RE = /^[\d\s()-]+$/;

export function readForm(formData: FormData): EnquiryData {
  const get = (key: EnquiryField) => String(formData.get(key) ?? "").trim();
  return { purpose: get("purpose"), name: get("name"), email: get("email"), phone: get("phone"), project: get("project") };
}

/** Fields in `optional` may be left empty, but are still checked when filled in. */
export function validate(data: EnquiryData, optional: EnquiryField[] = []) {
  const errors: NonNullable<EnquiryState["errors"]> = {};
  if (!purposeOptions.some((o) => o.value === data.purpose)) errors.purpose = "Please choose a service.";
  if (data.name.length < 2 || data.name.length > limits.name) errors.name = "Please enter your name.";
  else if (!/\p{L}/u.test(data.name)) errors.name = "Please enter a valid name.";
  if (!data.email) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(data.email) || data.email.length > limits.email) errors.email = "Please enter a valid email, like name@example.com.";
  const digits = data.phone.replace(/\D/g, "").length;
  if (!data.phone) errors.phone = "Please enter your phone number.";
  else if (!PHONE_RE.test(data.phone) || digits !== 10) errors.phone = "Please enter a 10-digit phone number, like 0410 576 590.";
  if (data.project.length < 10 || data.project.length > limits.project) {
    errors.project = data.project ? `Please tell us a little more (10–${limits.project} characters).` : "Please tell us about your project.";
  }
  for (const field of optional) if (!data[field]) delete errors[field];
  return errors;
}
