import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "btn-primary", // solid orange
  ghost: "btn-ghost", // outline on dark backgrounds
  outline: "btn-outline", // outline on light backgrounds
};

type Variant = { variant?: keyof typeof variants };

export function Button({ variant = "primary", className, ...props }: ComponentProps<"button"> & Variant) {
  return <button className={cn("btn", variants[variant], className)} {...props} />;
}

export function ButtonLink({ variant = "primary", className, ...props }: ComponentProps<typeof Link> & Variant) {
  return <Link className={cn("btn", variants[variant], className)} {...props} />;
}
