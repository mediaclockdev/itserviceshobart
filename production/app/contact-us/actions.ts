"use server";

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<Field, string>>;
  values?: Partial<Record<Field, string>>; // echoed back so a failed submit doesn't wipe the form
};

type Field = "purpose" | "name" | "email" | "phone" | "project";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never fill this hidden field.
  if (formData.get("company")) return { ok: true, message: "Thanks! We'll be in touch shortly." };

  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const data = {
    purpose: get("purpose"),
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    project: get("project"),
  };

  const errors: ContactState["errors"] = {};
  if (!data.purpose) errors.purpose = "Please choose a purpose.";
  if (!data.name || data.name.length > 100) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email) || data.email.length > 200) errors.email = "Please enter a valid email.";
  if (data.phone && !/^[\d\s+()-]{6,20}$/.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (data.project.length < 10 || data.project.length > 5000)
    errors.project = "Please tell us a little more (10–5000 characters).";
  if (Object.keys(errors).length) return { ok: false, message: "Please fix the highlighted fields.", errors, values: data };

  const text = [
    `Purpose: ${data.purpose}`,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "-"}`,
    "",
    data.project,
  ].join("\n");

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] Email not configured, enquiry received:\n" + text);
      return { ok: true, message: "Thanks! We'll be in touch shortly." };
    }
    console.error("[contact] RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL not set");
    return { ok: false, values: data, message: "Sorry, the form is unavailable right now. Please email info@itserviceshobart.com.au." };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      reply_to: data.email,
      subject: `New enquiry: ${data.purpose} — ${data.name}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return { ok: false, values: data, message: "Sorry, something went wrong. Please try again or email info@itserviceshobart.com.au." };
  }

  return { ok: true, message: "Thanks! We'll be in touch shortly." };
}
