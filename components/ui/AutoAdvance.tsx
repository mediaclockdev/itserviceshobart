"use client";

import { useEffect, useRef, type ComponentProps, type RefObject } from "react";

const DELAY = 4000; // ms between cards
const SLIDE = 1500; // ms for the smooth scroll to finish

/**
 * Moves a sideways-scrolling row on by one card every few seconds, forever and without copies: once a
 * card has slid off the left, it moves to the end of the row and the scroll position shifts back by its
 * width, so nothing visibly jumps. Only for rows that scroll sideways (the phone swipe rows), and off with
 * reduced motion, while touched or hovered, or while off screen.
 */
export function useAutoAdvance(ref: RefObject<HTMLElement | null>) {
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
}

/** A div that auto-advances, for rows rendered by server components. */
export default function AutoAdvance(props: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  useAutoAdvance(ref);
  return <div ref={ref} {...props} />;
}
