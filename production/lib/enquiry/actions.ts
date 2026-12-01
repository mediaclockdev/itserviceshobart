"use server";

import { site } from "@/content/site";
import {
  countryCodeOptions,
  HONEYPOT_FIELD,
  limits,
  purposeOptions,
  type EnquiryField,
  type EnquiryState,
} from "./config";

type EnquiryData = Record<EnquiryField, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[\d\s+()-]{6,20}$/;
const SEND_TIMEOUT_MS = 10_000;
const SUCCESS: EnquiryState = { ok: true, message: "Thanks! We'll be in touch shortly." };

export async function sendEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Real users never fill this hidden field.
  if (formData.get(HONEYPOT_FIELD)) return SUCCESS;

  const values = readForm(formData);
  const errors = validate(values);
  if (Object.keys(errors).length) {
    return { ok: false, message: "Please fix the highlighted fields.", errors, values };
  }

  const text = formatEnquiry(values);
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[enquiry] Email not configured, enquiry received:\n" + text);
      return SUCCESS;
    }
    console.error("[enquiry] RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL not set");
    return { ok: false, values, message: `Sorry, the form is unavailable right now. Please email ${site.email.label}.` };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL,
        reply_to: values.email,
        subject: `New enquiry: ${values.purpose} — ${values.name.replace(/\s+/g, " ")}`,
        text,
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  } catch (error) {
    console.error("[enquiry] Failed to send", error);
    return {
      ok: false,
      values,
      message: `Sorry, something went wrong. Please try again or email ${site.email.label}.`,
    };
  }

  return SUCCESS;
}

function readForm(formData: FormData): EnquiryData {
  const get = (key: EnquiryField) => String(formData.get(key) ?? "").trim();
  return {
    purpose: get("purpose"),
    name: get("name"),
    email: get("email"),
    countryCode: get("countryCode"),
    phone: get("phone"),
    project: get("project"),
  };
}

function validate(data: EnquiryData) {
  const errors: EnquiryState["errors"] = {};
  if (!purposeOptions.some((o) => o.value === data.purpose)) errors.purpose = "Please choose a purpose.";
  if (!data.name || data.name.length > limits.name) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email) || data.email.length > limits.email) errors.email = "Please enter a valid email.";
  if (data.phone) {
    const validCode = countryCodeOptions.some((o) => o.value === data.countryCode);
    if (!validCode || !PHONE_RE.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  }
  if (data.project.length < 10 || data.project.length > limits.project) {
    errors.project = `Please tell us a little more (10–${limits.project} characters).`;
  }
  return errors;
}

function formatEnquiry(data: EnquiryData) {
  return [
    `Purpose: ${data.purpose}`,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${formatPhone(data)}`,
    "",
    data.project,
  ].join("\n");
}

/** Adds the country code and drops the leading 0, unless the number already starts with "+". */
function formatPhone({ countryCode, phone }: EnquiryData) {
  if (!phone) return "-";
  return phone.startsWith("+") ? phone : `${countryCode} ${phone.replace(/^0/, "")}`;
}
