"use server";

import nodemailer from "nodemailer";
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
  const { SMTP_HOST, SMTP_PORT = "465", SMTP_USER, SMTP_PASSWORD, CONTACT_TO_EMAIL = SMTP_USER } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[enquiry] Email not configured, enquiry received:\n" + text);
      return SUCCESS;
    }
    console.error("[enquiry] SMTP_HOST / SMTP_USER / SMTP_PASSWORD not set");
    return { ok: false, values, message: `Sorry, the form is unavailable right now. Please email ${site.email.label}.` };
  }

  try {
    const port = Number(SMTP_PORT);
    // Port 465 is encrypted from the start; any other port must upgrade to TLS before the password is sent.
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: true,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
      connectionTimeout: SEND_TIMEOUT_MS,
      greetingTimeout: SEND_TIMEOUT_MS,
      socketTimeout: SEND_TIMEOUT_MS,
    });
    await transport.sendMail({
      // Mail servers usually reject any sender other than the account that signed in.
      from: { name: site.name, address: SMTP_USER },
      to: CONTACT_TO_EMAIL,
      replyTo: values.email,
      subject: `New enquiry: ${values.purpose} — ${values.name.replace(/\s+/g, " ")}`,
      text,
    });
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
