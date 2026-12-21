"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowIcon, CheckIcon } from "@/components/ui/icons";
import type { Capability } from "@/content/about";
import { cn } from "@/lib/cn";

// Must match the `stage` variant in globals.css.
const STAGE =
  "(height >= 26rem) and ((width >= 22rem) or (height >= 32rem)) and (scripting: enabled) and (prefers-reduced-motion: no-preference)";

// In screens of scrolling. Shorter than the designer's home page, so the About page doesn't drag between cards.
const HOLD = 0.3; // before the first image moves
const STEP = 0.7; // from one image to the next
const END = 0.3; // the last image stays this long before the page scrolls on, so the stage doesn't end in empty scrolling
const SWITCH = 0.81; // how far through a step the text changes, when the next image is almost in place

/** Starts and ends each move slowly, so every image settles before the next one moves. */
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * Stays pinned while scrolling moves from one capability to the next. Place it directly in a full-width section
 * that sets --frame, the image height from lg. Below lg, the image sits above the text and fills the space left.
 * On very short screens, or with reduced motion, tap a tab to change the image instead.
 */
export default function CapabilityStage({ items }: { items: Capability[] }) {
  const id = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const last = items.length - 1;

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const media = matchMedia(STAGE);
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!media.matches) return;

      const screen = stage.offsetHeight;
      const scrolled = -track.getBoundingClientRect().top;
      const position = Math.min(Math.max((scrolled / screen - HOLD) / STEP, 0), last);
      const index = Math.floor(position);
      const progress = Math.min(Math.max(scrolled / (track.offsetHeight - screen), 0), 1);

      // The CSS moves the images and progress bar, so scrolling only re-renders when the text changes.
      stage.style.setProperty("--position", String(index + ease(position - index)));
      stage.style.setProperty("--progress", String(progress));
      setActive(position - index > SWITCH ? index + 1 : index);
    };
    const requestUpdate = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [last]);

  function select(index: number) {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage || !matchMedia(STAGE).matches) {
      setActive(index);
      return;
    }
    // Scrolling to the capability makes it active.
    const start = window.scrollY + track.getBoundingClientRect().top;
    window.scrollTo({ top: start + (HOLD + STEP * index) * stage.offsetHeight, behavior: "smooth" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]'));
    // Start from the focused tab, because the active one only changes once scrolling reaches it.
    const current = tabs.indexOf(event.target as HTMLElement);
    const targets: Record<string, number> = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowRight: current === last ? 0 : current + 1, // below lg, the stage's tabs are in a row
      ArrowUp: current === 0 ? last : current - 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;

    event.preventDefault();
    tabs[next].focus({ preventScroll: true });
    select(next);
  }

  return (
    <div
      ref={trackRef}
      style={{ "--screens": 1 + HOLD + STEP * last + END } as CSSProperties}
      className="stage:h-[calc(var(--screens)*100svh)]"
    >
      <div ref={stageRef} className="stage:sticky stage:top-0 stage:h-svh stage:overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-1 origin-top scale-y-(--progress) bg-orange stage:block"
        />

        <div className="shell-content grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16 stage:h-full stage:max-lg:grid-rows-[1fr_auto] stage:max-lg:gap-4 stage:max-lg:py-4">
          {/* From lg, --u shrinks the text to fit shorter screens. It's 1rem, the normal size, from 640px high. */}
          <div className="stage:[--u:clamp(.8rem,2.5svh,1rem)] stage:lg:self-center">
            <p
              aria-hidden="true"
              className="text-8xl font-bold leading-none tracking-tight text-slate xl:text-9xl stage:max-lg:hidden stage:lg:text-[calc(6*var(--u))] stage:xl:text-[calc(8*var(--u))] stage:lg:[@media(height<40rem)]:hidden stage:lg:max-xl:[@media(height<46rem)]:hidden"
            >
              {String(active + 1).padStart(2, "0")}
            </p>

            <div
              role="tablist"
              aria-label="Capabilities"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              className="mt-8 flex flex-col stage:max-lg:mt-0 stage:max-lg:flex-row stage:max-lg:justify-between stage:lg:mt-[calc(1.25*var(--u))] stage:xl:mt-[calc(2*var(--u))]"
            >
              {items.map((item, i) => {
                const selected = i === active;
                return (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${i}`}
                    aria-selected={selected}
                    aria-controls={`${id}-panel-${i}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(i)}
                    className={cn(
                      "flex min-h-11 items-center gap-4 py-1.5 text-left lg:min-h-0 tracking-tight before:h-0.5 before:shrink-0 before:bg-current",
                      "stage:max-lg:gap-2 stage:max-lg:text-lg stage:lg:py-[calc(.375*var(--u))]",
                      selected
                        ? "text-2xl font-bold before:w-9 stage:max-lg:before:w-6 stage:lg:text-[calc(1.5*var(--u))]"
                        : "text-lg text-slate before:mr-3 before:w-6 hover:text-orange-strong stage:max-lg:before:mr-0 stage:max-lg:before:w-4 stage:lg:text-[calc(1.125*var(--u))]",
                    )}
                  >
                    {/* Below lg, the stage only has room for numbers. Screen readers still get the title. */}
                    <span aria-hidden="true" className="hidden stage:max-lg:inline">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="stage:max-lg:sr-only">{item.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Panels share one grid cell, so the height stays the same when switching. */}
            <div className="mt-9 grid stage:max-lg:mt-2 stage:lg:mt-[calc(1.25*var(--u))] stage:xl:mt-[calc(2.25*var(--u))]">
              {items.map((item, i) => (
                <div
                  key={item.title}
                  role="tabpanel"
                  id={`${id}-panel-${i}`}
                  aria-labelledby={`${id}-tab-${i}`}
                  className={cn("col-start-1 row-start-1", i !== active && "invisible")}
                >
                  <h3 className="heading-card stage:max-lg:text-[26px] stage:lg:text-[calc(2.375*var(--u))]">{item.title}</h3>
                  <ul className="mt-4 flex flex-col gap-2.5 text-lg text-slate stage:max-lg:mt-3 stage:max-lg:grid stage:max-lg:gap-x-6 stage:max-lg:gap-y-1.5 stage:max-lg:text-[clamp(.875rem,4.2vw,1rem)] stage:max-lg:sm:grid-cols-2 stage:lg:mt-[var(--u)] stage:lg:gap-[calc(.625*var(--u))] stage:lg:text-[calc(1.125*var(--u))]">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <CheckIcon className="mt-1 size-5 shrink-0 text-orange-strong" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {item.href && (
                    <Link href={item.href} className="tap-link mt-3 gap-1.5 font-extrabold hover:text-orange-strong stage:max-lg:mt-1 stage:lg:mt-[calc(.75*var(--u))]">
                      Explore {item.title} <ArrowIcon className="inline size-4 align-[-2px]" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* One frame showing the active image. On the stage, the images move up through it, or through the full height of the screen from lg. */}
          <div className="relative aspect-square sm:aspect-4/3 lg:aspect-auto lg:min-h-[600px] stage:aspect-auto stage:min-h-0 stage:max-lg:order-first stage:max-lg:overflow-hidden stage:max-lg:rounded-feature">
            {items.map((item, i) => (
              <div
                key={item.title}
                style={{ "--i": i } as CSSProperties}
                className={cn(
                  "absolute inset-0 overflow-hidden rounded-feature bg-ink",
                  // Each image sits one image height and gap below the last. --position moves them all up.
                  "stage:visible stage:will-change-transform stage:lg:inset-y-auto stage:lg:top-[calc(50%-var(--frame)/2)] stage:lg:h-(--frame)",
                  "stage:translate-y-[calc((var(--i)-var(--position,0))*(100%+clamp(140px,22svh,220px)))]",
                  i !== active && "invisible",
                )}
              >
                {/* Not lazy, because off-stage images would only start loading as they slide in. */}
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  loading="eager"
                  fetchPriority="low"
                  sizes="(min-width: 80rem) 670px, (min-width: 64rem) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
