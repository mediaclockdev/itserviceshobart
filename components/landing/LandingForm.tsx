"use client";

import { startTransition, useActionState, type ReactNode } from "react";
import { sendEnquiry } from "@/lib/enquiry/actions";
import { HONEYPOT_FIELD, type EnquiryState } from "@/lib/enquiry/config";
import type { LandingPath } from "@/lib/landing";

const initialState: EnquiryState = { ok: false, message: "" };

type LandingFormProps = {
  /** The page the enquiry came from, shown in the email. */
  page: LandingPath;
  /** Must be one of `purposeOptions`. */
  purpose: string;
  className?: string;
  submitClassName: string;
  submitLabel: string;
  /** The fields, named as in `EnquiryField`. */
  children: ReactNode;
  note?: ReactNode;
};

export default function LandingForm({ page, purpose, className, submitClassName, submitLabel, children, note }: LandingFormProps) {
  const [state, action, pending] = useActionState(sendEnquiry, initialState);

  if (state.ok) return <p role="status" className="lp-form-success">{state.message}</p>;

  const error = Object.values(state.errors ?? {})[0] ?? state.message;

  return (
    <form
      className={className}
      action={action}
      // Submitting this way keeps what was typed when the server returns an error.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      <input type="hidden" name="landingPage" value={page} />
      <input type="hidden" name="purpose" value={purpose} />
      {children}
      {error && <p role="alert" style={{ margin: "0 0 12px", color: "#c2370a", fontWeight: 600 }}>{error}</p>}
      <button type="submit" className={submitClassName} disabled={pending}>
        {pending ? "Sending…" : submitLabel}
      </button>
      {note}
    </form>
  );
}
