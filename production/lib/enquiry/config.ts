import { services } from "@/content/services";

// Shared by the enquiry form and its Server Action, so both accept the same values.

export const purposeOptions = [...services.map((s) => s.title), "General Enquiry"].map((title) => ({
  value: title,
  label: title,
}));

export const countryCodeOptions = [
  { value: "+61", label: "AU +61" },
  { value: "+91", label: "IN +91" },
  { value: "+64", label: "NZ +64" },
];

/** Hidden spam-trap field. The name is deliberately one browsers won't autofill. */
export const HONEYPOT_FIELD = "hp_check";

export const limits = { name: 100, email: 200, project: 5000 };

export type EnquiryField = "purpose" | "name" | "email" | "countryCode" | "phone" | "project";

export type EnquiryState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<EnquiryField, string>>;
  values?: Partial<Record<EnquiryField, string>>; // echoed back so a failed submit doesn't wipe the form
};
