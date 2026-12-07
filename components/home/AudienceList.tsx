"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import Collapse from "@/components/ui/Collapse";
import type { Audience } from "@/content/home";
import { cn } from "@/lib/cn";

// Timings from the design: rows open over 0.62s; their contents fade in 0.08s later while rising 12px.
const REVEAL =
  "[transition:opacity_320ms_ease_80ms,translate_520ms_cubic-bezier(.16,1,.3,1)_80ms] motion-reduce:transition-none";

export default function AudienceList({ audiences }: { audiences: Audience[] }) {
  const id = useId();
  const [active, setActive] = useState(0);
  // Hovering a row opens it after a moment, so sweeping the mouse past doesn't flick through every row.
  const hoverTimer = useRef(0);
  const hover = (i: number) => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setActive(i), 50);
  };

  return (
    <ul className="border-t border-line">
      {audiences.map(({ title, tagline, image }, i) => {
        const open = i === active;
        return (
          <li
            key={title}
            onMouseEnter={() => hover(i)}
            onMouseLeave={() => clearTimeout(hoverTimer.current)}
            onClick={() => setActive(i)}
            className={cn("group grid cursor-pointer grid-cols-[3.5rem_1fr] items-center border-b border-line py-5 lg:grid-cols-[8rem_22.5rem_1fr] lg:gap-x-12 lg:py-8 transition-colors duration-300", open && "bg-white")}
          >
            <span
              aria-hidden="true"
              className={cn(
                "text-2xl transition-colors duration-300 lg:text-[43px] lg:leading-none",
                open ? "text-orange" : "text-slate/50",
              )}
            >
              {String(i + 1).padStart(2, "0")}.
            </span>

            <div className="lg:order-last">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`${id}-${i}`}
                  onClick={() => setActive(i)}
                  className={cn("heading-card w-full cursor-pointer py-2 text-left lg:py-0", !open && "hover:text-orange-strong")}
                >
                  {title}
                </button>
              </h3>
              <Collapse open={open} id={`${id}-${i}`} className="transition-[grid-template-rows] duration-[620ms] ease-[cubic-bezier(.16,1,.3,1)]">
                <p
                  className={cn(
                    "pt-3 text-xl text-slate",
                    REVEAL,
                    open ? "opacity-100" : "translate-y-3 opacity-0",
                  )}
                >
                  {tagline}
                </p>
              </Collapse>
            </div>

            <Collapse open={open} className="max-lg:col-start-2 transition-[grid-template-rows] duration-[620ms] ease-[cubic-bezier(.16,1,.3,1)]">
              {/* Fades and rises into place as the row opens. */}
              <div
                className={cn(
                  "relative aspect-4/3 overflow-hidden rounded-card bg-linear-to-br from-navy via-deep-blue to-orange max-lg:mt-5",
                  REVEAL,
                  open ? "opacity-100" : "translate-y-3 opacity-0",
                )}
              >
                {image && (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 64rem) 360px, 100vw"
                    className="object-cover"
                  />
                )}
              </div>
            </Collapse>
          </li>
        );
      })}
    </ul>
  );
}
