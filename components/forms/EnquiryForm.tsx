"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/form/controls";
import Field, { fieldProps } from "@/components/ui/form/Field";
import { cn } from "@/lib/cn";
import { sendEnquiry } from "@/lib/enquiry/actions";
import {
  countryCodeOptions,
  HONEYPOT_FIELD,
  limits,
  purposeOptions,
  type EnquiryField,
  type EnquiryState,
} from "@/lib/enquiry/config";

const initialState: EnquiryState = { ok: false, message: "" };

type EnquiryFormProps = {
  submitLabel: string;
  /** Tighter spacing, with placeholders in place of visible labels. */
  compact?: boolean;
  /** Preselects the service. Must be one of `purposeOptions`. */
  defaultPurpose?: string;
};

export default function EnquiryForm({ submitLabel, compact = false, defaultPurpose = "" }: EnquiryFormProps) {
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

  if (state.ok) {
    return (
      <div ref={resultRef}>
        <p role="status" tabIndex={-1} className="rounded-[10px] bg-mist p-6 text-lg font-semibold outline-none">
          {state.message}
        </p>
      </div>
    );
  }

  const { errors = {}, values = {} } = state;

  const field = (name: EnquiryField, label: string) => {
    const id = `${formId}-${name}`;
    return {
      wrapper: { id, label, error: errors[name], labelHidden: compact },
      control: { ...fieldProps(id, errors[name]), name, defaultValue: values[name] },
    };
  };

  const purpose = field("purpose", "Purpose of Contact");
  const name = field("name", "Your Name");
  const email = field("email", "Your Email");
  const phone = field("phone", "Phone (optional)");
  const project = field("project", "Tell us about your project");

  return (
    <div ref={resultRef}>
      {/* The key remounts the form so a failed submit restores the submitted values. */}
      <form
        key={JSON.stringify(values)}
        action={action}
        noValidate
        className={cn("flex flex-col", compact ? "gap-3.5" : "gap-7")}
      >
        <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        <Field {...purpose.wrapper}>
          <Select
            {...purpose.control}
            defaultValue={values.purpose ?? defaultPurpose}
            options={purposeOptions}
            placeholder="Select a service"
            required
          />
        </Field>

        <Field {...name.wrapper}>
          <Input
            {...name.control}
            required
            autoComplete="name"
            maxLength={limits.name}
            placeholder={compact ? "Your name" : undefined}
          />
        </Field>

        <Field {...email.wrapper}>
          <Input
            {...email.control}
            type="email"
            required
            autoComplete="email"
            maxLength={limits.email}
            placeholder={compact ? "Email address" : undefined}
          />
        </Field>

        <Field {...phone.wrapper}>
          <div className="grid gap-3 min-[375px]:grid-cols-[7.5rem_1fr]">
            <Select
              name="countryCode"
              aria-label="Country code"
              defaultValue={values.countryCode ?? countryCodeOptions[0].value}
              options={countryCodeOptions}
            />
            <Input
              {...phone.control}
              type="tel"
              autoComplete="tel-national"
              placeholder={compact ? "Phone (optional)" : "0410 576 590"}
            />
          </div>
        </Field>

        <Field {...project.wrapper}>
          <Textarea
            {...project.control}
            required
            rows={compact ? 3 : 5}
            maxLength={limits.project}
            placeholder={compact ? "What can we help you with?" : undefined}
          />
        </Field>

        <Button type="submit" disabled={pending} className="mt-2 w-full disabled:opacity-60">
          {pending ? "Sending…" : submitLabel}
        </Button>

        {state.message && (
          <p role="alert" className="text-sm font-semibold text-orange-strong">
            {state.message}
          </p>
        )}

        <p className="text-sm text-slate">
          By submitting this form, you agree that IT Services Hobart may contact you about this enquiry.
        </p>
      </form>
    </div>
  );
}
