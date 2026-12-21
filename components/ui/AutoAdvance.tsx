"use client";

import { useCallback, useEffect, useRef, useState, type ComponentProps, type RefObject } from "react";
import { cn } from "@/lib/cn";

const DELAY = 4000; // ms between cards
const SLIDE = 1500; // ms for the smooth scroll to finish

/**
 * Moves a sideways-scrolling row on by one card every few seconds, forever and without copies: once a
 * card has slid off the left, it moves to the end of the row and the scroll position shifts back by its
 * width, so nothing visibly jumps. Only for rows that scroll sideways (the phone swipe rows), and off with
 * reduced motion, while touched or hovered, or while off screen.
 */
export function useAutoAdvance(ref: RefObject<HTMLElement | null>) {
  // Which card (in its original order) sits at the row's left edge, for the dots.
  const [active, setActive] = useState(0);
  const [count, setCount] = useState(0);
  const original = useRef<Element[]>([]);
  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    original.current = [...row.children];
    setCount(original.current.length);
    const onScroll = () => {
      const left = row.getBoundingClientRect().left;
      let best = row.children[0];
      for (const card of row.children) {
        if (Math.abs(card.getBoundingClientRect().left - left) < Math.abs(best.getBoundingClientRect().left - left)) best = card;
      }
      setActive(Math.max(0, original.current.indexOf(best)));
    };
    row.addEventListener("scroll", onScroll, { passive: true });
    return () => row.removeEventListener("scroll", onScroll);
  }, [ref]);
  const goTo = useCallback((i: number) => {
    const row = ref.current;
    const card = original.current[i] as HTMLElement | undefined;
    if (row && card) row.scrollTo({ left: card.offsetLeft - (row.children[0] as HTMLElement).offsetLeft, behavior: "smooth" });
  }, [ref]);

  useEffect(() => {
    const row = ref.current;
    if (!row || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let held = false;
    let visible = false;
    let settle: ReturnType<typeof setTimeout>;
    const hold = () => (held = true);
    const release = () => (held = false);
    const events = [["touchstart", hold], ["touchend", release], ["mouseenter", hold], ["mouseleave", release]] as const;
    events.forEach(([name, fn]) => row.addEventListener(name, fn, { passive: true }));
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(row);

    // Wider screens show these cards as a grid or list, so put them back in their original order
    // as soon as the row stops scrolling sideways (and on unmount).
    const original = [...row.children];
    const sideways = () => /auto|scroll/.test(getComputedStyle(row).overflowX);
    const restore = () => {
      if (original.some((card, i) => row.children[i] !== card)) {
        row.append(...original);
        row.scrollLeft = 0;
      }
    };
    const onResize = () => !sideways() && restore();
    addEventListener("resize", onResize);

    // Moves cards that are fully off the left to the end. ponytail: reorders nodes React rendered;
    // fine while these lists never change after render.
    const recycle = () => {
      let [first, second] = row.children as unknown as HTMLElement[];
      while (second && row.scrollLeft >= second.offsetLeft - first.offsetLeft - 8) {
        const shift = second.offsetLeft - first.offsetLeft;
        row.style.scrollSnapType = "none";
        row.append(first);
        row.scrollLeft -= shift;
        row.style.removeProperty("scroll-snap-type");
        [first, second] = row.children as unknown as HTMLElement[];
      }
    };

    const timer = setInterval(() => {
      if (held || !visible || !sideways()) return;
      if (row.scrollWidth - row.clientWidth < 8 || row.children.length < 2) return;
      recycle();
      const [first, second] = row.children as unknown as HTMLElement[];
      row.scrollTo({ left: row.scrollLeft + second.offsetLeft - first.offsetLeft, behavior: "smooth" });
      settle = setTimeout(recycle, SLIDE);
    }, DELAY);

    return () => {
      clearInterval(timer);
      clearTimeout(settle);
      observer.disconnect();
      removeEventListener("resize", onResize);
      restore();
      events.forEach(([name, fn]) => row.removeEventListener(name, fn));
    };
  }, [ref]);

  return { active, goTo, count };
}

/** Dots under a phone swipe row: show which card is in view and jump to one. Hidden from md up, where the row is a grid. */
export function SliderDots({ count, active, goTo, label, dark = false }: { count: number; active: number; goTo: (i: number) => void; label: string; dark?: boolean }) {
  if (count < 2) return null;
  return (
    <div className="mt-5 flex justify-center gap-1 md:hidden">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => goTo(i)}
          aria-label={`${label} ${i + 1} of ${count}`}
          aria-current={i === active || undefined}
          className="grid size-6 place-items-center"
        >
          <span
            className={cn(
              "block h-2 rounded-full transition-all duration-300",
              i === active ? "w-6 bg-orange" : cn("w-2", dark ? "bg-white/35" : "bg-navy/20"),
            )}
          />
        </button>
      ))}
    </div>
  );
}

/** A div that auto-advances, for rows rendered by server components. */
/** Dots show only with `dotsLabel`: leave it out where the cards stack instead of swiping. */
export default function AutoAdvance({ dotsLabel, dark, ...props }: ComponentProps<"div"> & { dotsLabel?: string; dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const slider = useAutoAdvance(ref);
  return (
    <>
      <div ref={ref} {...props} />
      {dotsLabel && <SliderDots {...slider} label={dotsLabel} dark={dark} />}
    </>
  );
}
