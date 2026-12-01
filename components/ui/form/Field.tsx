import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  /** Hides the label visually but keeps it for screen readers. */
  labelHidden?: boolean;
  children: ReactNode;
};

/** Label, control and error message. Spread `fieldProps()` onto the control inside. */
export default function Field({ id, label, error, labelHidden, children }: FieldProps) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className={cn(labelHidden ? "sr-only" : "mb-2.5 text-[15px]")}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-orange-strong">
          {error}
        </p>
      )}
    </div>
  );
}

/** Links a control to its Field label and error message. */
export function fieldProps(id: string, error?: string) {
  return {
    id,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}
