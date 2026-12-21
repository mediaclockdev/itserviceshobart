"use server";

import { site } from "@/content/site";
import {
  COUNTRY_CODE,
  HONEYPOT_FIELD,
  readForm,
  validate,
  type EnquiryData,
  type EnquiryState,
} from "./config";

const SEND_TIMEOUT_MS = 10_000;
const SUCCESS: EnquiryState = { ok: true, message: "Thanks! We'll be in touch shortly." };

export async function sendEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Real users never fill this hidden field.
  if (formData.get(HONEYPOT_FIELD)) return SUCCESS;

  const values = readForm(formData);
  const errors = validate(values);
  if (Object.keys(errors).length) {
    return { ok: false, message: "Please fill the highlighted fields.", errors, values };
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
function formatPhone({ phone }: EnquiryData) {
  return phone.startsWith("+") ? phone : `${COUNTRY_CODE} ${phone.replace(/^0/, "")}`;
}
