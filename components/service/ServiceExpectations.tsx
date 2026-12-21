"use client";

import { useEffect, useRef, useState } from "react";
import Collapse from "@/components/ui/Collapse";
import { CheckIcon } from "@/components/ui/icons";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";
import { cn } from "@/lib/cn";

const number = (i: number) => String(i + 1).padStart(2, "0");

const AUTO_MS = 4000;
// Only where the answer shows in the side panel, so phones' lists don't open and close by themselves.
const AUTO = "(width >= 48rem) and (prefers-reduced-motion: no-preference)";

/**
 * Visitors pick the situation that sounds like them and see how we'd start.
 * From md the answer shows in a dark panel beside the list; on phones it opens under the choice.
 */
export default function ServiceExpectations({ scenarios, included, ...intro }: ServicePageContent["expectations"]) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const current = scenarios[active];

  // Runs the rotation only while the section is on screen, starting again from the first situation each time it comes into view.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) setActive(0);
    }, { threshold: 0.3 });
    observer.observe(sectionRef.current!);
    return () => observer.disconnect();
  }, []);

  // Moves to the next situation every 4s. Changing `active` by hand restarts the wait.
  useEffect(() => {
    if (!inView || paused || !matchMedia(AUTO).matches) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % scenarios.length), AUTO_MS);
    return () => clearTimeout(timer);
  }, [active, inView, paused, scenarios.length]);

  return (
    <Section curveFrom="muted">
      <div ref={sectionRef} className="shell-content">
        <SectionHeading layout="split" {...intro} />

        <div className="grid gap-6 md:grid-cols-[5fr_6fr] md:gap-10 lg:gap-16">
          <Reveal>
            {/* Hovering or focusing the list pauses the rotation, so it never moves away from what someone is reading. */}
            <ul
              className="flex flex-col gap-2"
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              {scenarios.map((scenario, i) => {
                const open = i === active;
                return (
                  <li key={scenario.title}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setActive(i)}
                      onMouseEnter={() => {
                        setPaused(true);
                        setActive(i);
                      }}
                      className={cn(
                        "relative flex w-full items-center gap-4 overflow-hidden rounded-card border-2 p-4 text-left transition-colors md:p-5",
                        open ? "border-orange bg-orange/5" : "border-line hover:border-orange/40",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors",
                          open ? "bg-orange text-white" : "bg-cloud text-slate",
                        )}
                      >
                        {number(i)}
                      </span>
                      <span className="text-lg font-bold leading-snug tracking-tight">{scenario.title}</span>
                      {/* Fills over 4s to show when the next situation comes up. */}
                      {open && inView && !paused && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 hidden h-1 origin-left animate-[expectations-timer_4s_linear] bg-orange motion-safe:md:block"
                        />
                      )}
                    </button>
                    <Collapse open={open} className="transition-[grid-template-rows] duration-500 md:hidden">
                      {scenario.subheading && <p className="px-4 pt-3 font-semibold text-orange-strong">{scenario.subheading}</p>}
                      <p className={cn("body-text px-4 pb-2 text-slate", scenario.subheading ? "pt-1" : "pt-3")}>{scenario.description}</p>
                    </Collapse>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal className="hidden md:block">
            <div aria-live="polite" className="sticky top-8 overflow-hidden rounded-feature bg-charcoal p-10 text-white lg:p-12">
              {/* The key restarts the animation each time the choice changes. */}
              <div key={active} className="animate-[reveal-block_.7s_cubic-bezier(.165,.84,.44,1)] motion-reduce:animate-none">
                <p aria-hidden="true" className="text-8xl font-bold leading-none tracking-tight text-transparent [-webkit-text-stroke:1.5px_rgb(241_90_38/.6)]">
                  {number(active)}
                </p>
                <p className="eyebrow mt-8">{current.label ?? "How we start"}</p>
                <p className="heading-card text-balance">{current.heading ?? current.title}</p>
                {current.subheading && <p className="mt-2 text-lg font-semibold text-orange">{current.subheading}</p>}
                <p className="body-text mt-5 text-fog">{current.description}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 md:mt-20">
          <h3 className="heading-card">{included.title}</h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 md:mt-8 lg:grid-cols-3">
            {included.items.map((item) => (
              <Reveal as="li" key={item} className="flex gap-3 rounded-card bg-cloud p-5 font-semibold">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-orange text-white">
                  <CheckIcon className="size-4" />
                </span>
                {item}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
