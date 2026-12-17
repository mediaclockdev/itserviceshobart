"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** Links to the Home page; on the Home page itself it scrolls back to the top, which Next's Link doesn't do for the current URL. */
export default function HomeLink({ onClick, ...props }: Omit<ComponentProps<typeof Link>, "href">) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      onClick={(event) => {
        onClick?.(event);
        if (pathname !== "/") return;
        event.preventDefault();
        scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      }}
      {...props}
    />
  );
}
