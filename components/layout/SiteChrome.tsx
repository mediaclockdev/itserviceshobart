"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { isLandingPath } from "@/lib/landing";

/** Shows the site header, footer or popup on every page except the ad landing pages. */
export default function SiteChrome({ children }: { children: ReactNode }) {
  return isLandingPath(usePathname()) ? null : children;
}
