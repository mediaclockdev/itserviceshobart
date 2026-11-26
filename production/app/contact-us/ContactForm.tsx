"use client";

import { useActionState } from "react";
import { sendEnquiry, type ContactState } from "./actions";

const purposes = [
  "Website Development",
  "Mobile App Development",
  "Software Development",
  "Business Email & Hosting",
  "Digital Marketing",
  "Technical Support",
];

const initial: ContactState = { ok: false, message: "" };

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const err = state.errors ?? {};
  const v = state.values ?? {};

  if (state.ok) {
    return (
      <p role="status" className="rounded-[10px] bg-mist p-6 text-lg font-semibold">
        {state.message}
      </p>
    );
  }

  return (
    <form key={JSON.stringify(v)} action={action} noValidate className="flex flex-col gap-7">
      {/* Honeypot (hidden from people, bots fill it) */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <Field id="purpose" label="Purpose of Contact" error={err.purpose}>
        <select id="purpose" name="purpose" required defaultValue={v.purpose ?? ""} className="field-input" aria-invalid={!!err.purpose}>
          <option value="" disabled>Select purpose</option>
          {purposes.map((p) => <option key={p}>{p}</option>)}
        </select>
      </Field>

      <Field id="name" label="Your Name" error={err.name}>
        <input id="name" name="name" defaultValue={v.name} type="text" required autoComplete="name" maxLength={100} className="field-input" aria-invalid={!!err.name} />
      </Field>

      <Field id="email" label="Your Email" error={err.email}>
        <input id="email" name="email" defaultValue={v.email} type="email" required autoComplete="email" maxLength={200} className="field-input" aria-invalid={!!err.email} />
      </Field>

      <Field id="phone" label="Phone (optional)" error={err.phone}>
        <div className="flex">
          <span className="grid place-items-center rounded-l-[10px] border border-r-0 border-[#cfd7dc] bg-mist px-4 text-[17px] whitespace-nowrap">🇦🇺 +61</span>
          <input id="phone" name="phone" defaultValue={v.phone} type="tel" autoComplete="tel" placeholder="0410 576 590" className="field-input rounded-l-none" aria-invalid={!!err.phone} />
        </div>
      </Field>

      <Field id="project" label="Tell us about your project" error={err.project}>
        <textarea id="project" name="project" defaultValue={v.project} required rows={5} maxLength={5000} className="field-input resize-y" aria-invalid={!!err.project} />
      </Field>

      <button type="submit" disabled={pending} className="btn btn-primary mt-4 w-full disabled:opacity-60">
        {pending ? "SENDING…" : "SEND REQUEST"}
      </button>

      {state.message && (
        <p role="alert" className="text-sm font-semibold text-orange-strong">{state.message}</p>
      )}
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="mb-2.5 text-[15px]">{label}</label>
      {children}
      {error && <p className="mt-2 text-sm text-orange-strong">{error}</p>}
    </div>
  );
}
