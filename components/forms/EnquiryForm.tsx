"use client";

import { useActionState, useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/form/controls";
import Field, { fieldProps } from "@/components/ui/form/Field";
import { cn } from "@/lib/cn";
import { sendEnquiry } from "@/lib/enquiry/actions";
import {
  COUNTRY_CODE,
  HONEYPOT_FIELD,
  limits,
  purposeOptions,
  readForm,
  validate,
  type EnquiryField,
  type EnquiryState,
} from "@/lib/enquiry/config";

const initialState: EnquiryState = { ok: false, message: "" };

type EnquiryFormProps = {
  submitLabel: string;
  /** Tighter spacing, with placeholders in place of visible labels. */
  compact?: boolean;
  /** Adds * to the placeholders. Every field is required. */
  requiredMarks?: boolean;
  /** Preselects the service. Must be one of `purposeOptions`. */
  defaultPurpose?: string;
};

export default function EnquiryForm({ submitLabel, compact = false, requiredMarks = false, defaultPurpose = "" }: EnquiryFormProps) {
  const [state, action, pending] = useActionState(sendEnquiry, initialState);
  // Next.js can keep several pages mounted, so ids must be unique to each form.
  const formId = useId();

  // After each submit, focus the success message or first invalid field. On phones it could be off-screen.
  // The ref stops this repeating when Next.js shows the page again, which re-runs effects.
  const resultRef = useRef<HTMLDivElement>(null);
  const handledState = useRef(state);
  useEffect(() => {
    if (handledState.current === state) return;
    handledState.current = state;
    resultRef.current?.querySelector<HTMLElement>('[role="status"], [aria-invalid="true"]')?.focus();
  }, [state]);

  // Checked in the browser on submit, then live as fields change, so mistakes show without a round trip.
  // Null until the first submit, and after one that passes, so the server's answer shows instead.
  const [checked, setChecked] = useState<EnquiryState["errors"] | null>(null);
  const check = (form: HTMLFormElement) => validate(readForm(new FormData(form)));
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const errors = check(event.currentTarget);
    if (!Object.keys(errors).length) return setChecked(null);
    event.preventDefault();
    setChecked(errors);
    const form = event.currentTarget;
    requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  };

  if (state.ok) {
    return (
      <div ref={resultRef}>
        <p role="status" tabIndex={-1} className="rounded-[10px] bg-mist p-6 text-lg font-semibold outline-none">
          {state.message}
        </p>
      </div>
    );
  }

  const { values = {} } = state;
  const errors = checked ?? state.errors ?? {};

  const field = (name: EnquiryField, label: string) => {
    const id = `${formId}-${name}`;
    return {
      wrapper: { id, label, error: errors[name], labelHidden: compact },
      control: { ...fieldProps(id, errors[name]), name, defaultValue: values[name] },
    };
  };

  const mark = requiredMarks ? " *" : "";
  const purpose = field("purpose", "Purpose of Contact");
  const name = field("name", "Your Name");
  const email = field("email", "Your Email");
  const phone = field("phone", "Phone");
  const project = field("project", "Tell us about your project");

  return (
    <div ref={resultRef}>
      {/* The key remounts the form so a failed submit restores the submitted values. */}
      <form
        key={JSON.stringify(values)}
        action={action}
        onSubmit={onSubmit}
        onChange={(event) => checked && setChecked(check(event.currentTarget))}
        noValidate
        className={cn("flex flex-col", compact ? "gap-3.5" : "gap-7")}
      >
        <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        <Field {...purpose.wrapper}>
          <Select
            {...purpose.control}
            defaultValue={values.purpose ?? defaultPurpose}
            options={purposeOptions}
            placeholder={`Select a service${mark}`}
            required
          />
        </Field>

        <Field {...name.wrapper}>
          <Input
            {...name.control}
            required
            autoComplete="name"
            maxLength={limits.name}
            placeholder={compact ? `Your name${mark}` : undefined}
          />
        </Field>

        <Field {...email.wrapper}>
          <Input
            {...email.control}
            type="email"
            required
            autoComplete="email"
            maxLength={limits.email}
            placeholder={compact ? `Email address${mark}` : undefined}
          />
        </Field>

        <Field {...phone.wrapper}>
          {/* Australian 10-digit numbers, like 0410 576 590. The server adds +61 and drops the leading 0. */}
          <div className="field-prefixed">
            <span aria-hidden="true">{COUNTRY_CODE}</span>
            <input
              {...phone.control}
              type="tel"
              required
              autoComplete="tel-national"
              inputMode="tel"
              maxLength={14}
              placeholder={compact ? `Phone number${mark}` : "0410 576 590"}
            />
          </div>
        </Field>

        <Field {...project.wrapper}>
          <Textarea
            {...project.control}
            required
            rows={compact ? 3 : 5}
            maxLength={limits.project}
            placeholder={compact ? `What can we help you with?${mark}` : undefined}
          />
        </Field>

        <Button type="submit" disabled={pending} className="mt-2 w-full disabled:opacity-60">
          {pending ? "Sending…" : submitLabel}
        </Button>

        {checked && Object.keys(checked).length > 0 ? (
          <p role="alert" className="text-sm font-semibold text-orange-strong">
            Please fill the highlighted fields.
          </p>
        ) : state.message && (
          <p role="alert" className="text-sm font-semibold text-orange-strong">
            {state.message}
          </p>
        )}

        <p className="text-sm text-slate">
          By submitting this form, you agree that IT Services Hobart may contact you about this enquiry. See our{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-orange-strong">Privacy Policy</Link>.
        </p>
      </form>
    </div>
  );
}
