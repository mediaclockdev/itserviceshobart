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
  const classes = cn("btn", variants[variant], className);
  // A same-page anchor is a plain link: Next's Link ignores a click once the URL already has that hash.
  if (typeof props.href === "string" && props.href.startsWith("#")) {
    const { href, children, id, onClick, "aria-label": ariaLabel } = props;
    return <a href={href} id={id} onClick={onClick} aria-label={ariaLabel} className={classes}>{children}</a>;
  }
  return <Link className={classes} {...props} />;
}
