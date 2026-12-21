"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Faq } from "@/content/types";
import { cn } from "@/lib/cn";

const tones = {
  light: { list: "gap-3 md:gap-4", item: "rounded-card bg-white", summary: "p-5 md:py-6", answer: "px-5 text-slate" }, // on muted sections
  dark: {
    list: "gap-3 md:gap-4",
    item: "rounded-[22px] border border-white/15 bg-white/[.035]",
    summary: "p-5 md:py-6",
    answer: "px-5 text-fog",
  },
  // Numbered rows divided by lines, on light or muted sections. Answers line up with the questions.
  numbered: {
    list: "border-t border-field",
    item: "border-b border-field",
    summary: "py-6 md:py-8",
    answer: "max-w-4xl pl-13 text-slate md:pl-22",
  },
};

const FOLLOW_MS = 500; // a little longer than the 450ms open transition
const FOLLOW_MAX_MS = 1000; // keeps correcting a little longer if an answer closing above is still shifting the page
const MAX_STEP = 24; // px scrolled per frame at most
const GAP_BELOW_NEXT = 12; // px left under the next question
const VIEWPORT_MARGIN = 24; // px kept clear at the bottom of the screen

type FaqListProps = {
  items: Faq[];
  tone?: keyof typeof tones;
  /** While an answer opens, scroll along so it and the next question stay in view. */
  followScroll?: boolean;
};

/** Expandable questions, one open at a time, starting with the first. */
export default function FaqList({ items, tone = "light", followScroll = true }: FaqListProps) {
  const id = useId();
  const styles = tones[tone];
  const numbered = tone === "numbered";
  const [open, setOpen] = useState<number | null>(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  /** Scrolls frame by frame while answer `i` expands, keeping it and the next question on screen. */
  const follow = (i: number) => {
    const question = buttons.current[i];
    if (!question) return;
    const next = buttons.current[i + 1];
    const item = question.closest<HTMLElement>("[data-faq-item]")!;

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // No animation to follow: once open, bring the answer (and the next question if there is one) into view.
      requestAnimationFrame(() => (next ?? item).scrollIntoView({ block: "nearest" }));
      return;
    }

    const headerOffset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-offset")) || 0;
    const start = performance.now();
    const step = (now: number) => {
      // The target: the next question's bottom (or, on the last item, the open answer's bottom), kept on screen.
      const bottom = next
        ? next.getBoundingClientRect().bottom + GAP_BELOW_NEXT
        : item.getBoundingClientRect().bottom;
      const limit = innerHeight - VIEWPORT_MARGIN;
      // Never scroll the open question above the header.
      const room = question.getBoundingClientRect().top - headerOffset;
      const by = Math.min(bottom - limit, MAX_STEP, room);
      if (by > 0) scrollBy(0, by);
      const elapsed = now - start;
      if (elapsed < FOLLOW_MS || (by > 0 && elapsed < FOLLOW_MAX_MS)) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  const toggle = (i: number) => {
    cancelAnimationFrame(frame.current);
    const opening = open !== i;
    setOpen(opening ? i : null);
    if (opening && followScroll) follow(i);
  };

  return (
    <div className={cn("flex flex-col", styles.list)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${id}-answer-${i}`;
        const buttonId = `${id}-question-${i}`;
        return (
          <div key={item.q} data-faq-item className={cn("group", styles.item)} data-open={isOpen || undefined}>
            <h3>
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-4 text-left heading-item md:gap-6",
                  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-strong",
                  styles.summary,
                )}
              >
                {numbered && (
                  <span aria-hidden="true" className="w-9 shrink-0 text-slate/50 group-data-open:text-orange-strong md:w-16 md:text-3xl">
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                )}
                <span className="flex-1">{item.q}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "text-2xl transition duration-400 motion-reduce:transition-none group-data-open:rotate-45",
                    numbered &&
                      "grid size-9 shrink-0 place-items-center rounded-full border border-field leading-none font-normal group-data-open:border-orange-strong group-data-open:bg-orange-strong group-data-open:text-white md:size-10",
                  )}
                >
                  +
                </span>
              </button>
            </h3>
            {/* Height animates with the grid trick: rows go from 0fr to 1fr, the inner div clips. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-450 ease-out motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <p className={cn("body-text pb-6", styles.answer)}>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
