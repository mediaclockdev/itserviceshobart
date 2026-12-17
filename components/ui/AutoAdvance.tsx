"use client";

import { useEffect, useRef, type ComponentProps, type RefObject } from "react";

const DELAY = 4000; // ms between cards

/**
 * Moves a sideways-scrolling row on by one card every few seconds, in an endless loop: a copy of the cards
 * follows the originals, and on reaching the copy the row jumps back by one set, which looks the same.
 * Does nothing while the row isn't scrollable (the desktop grids), with reduced motion, while touched
 * or hovered, or while off screen.
 */
export function useAutoAdvance(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const row = ref.current;
    if (!row || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const originals = [...row.children] as HTMLElement[];
    if (originals.length < 2) return;
    // The copies are only for the loop: hidden from desktop layouts, screen readers and keyboards.
    // ponytail: React doesn't know about them, fine while these lists never change after render.
    const copies = originals.map((card) => {
      const copy = card.cloneNode(true) as HTMLElement;
      copy.removeAttribute("id");
      copy.setAttribute("aria-hidden", "true");
      copy.inert = true;
      copy.classList.add("md:hidden");
      // Reveal only fades in the cards it watches, so show the copies' content straight away.
      [copy, ...copy.querySelectorAll<HTMLElement>(".reveal-block, .reveal-words")].forEach((el) => el.setAttribute("data-shown", ""));
      return row.appendChild(copy);
    });

    let held = false;
    let visible = false;
    const hold = () => (held = true);
    const release = () => (held = false);
    const events = [["touchstart", hold], ["touchend", release], ["mouseenter", hold], ["mouseleave", release]] as const;
    events.forEach(([name, fn]) => row.addEventListener(name, fn, { passive: true }));
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(row);

    const timer = setInterval(() => {
      if (held || !visible || row.scrollWidth - row.clientWidth < 8) return;
      const start = originals[0].offsetLeft;
      const loop = copies[0].offsetLeft - start;
      // On a copy: jump back to its original without animation, so the next move carries on seamlessly.
      if (row.scrollLeft >= loop - 8) {
        row.style.scrollSnapType = "none";
        row.scrollLeft -= loop;
        row.style.removeProperty("scroll-snap-type");
      }
      const cards = [...originals, ...copies];
      const next = cards.find((card) => card.offsetLeft - start > row.scrollLeft + 8);
      if (next) row.scrollTo({ left: next.offsetLeft - start, behavior: "smooth" });
    }, DELAY);

    return () => {
      clearInterval(timer);
      observer.disconnect();
      events.forEach(([name, fn]) => row.removeEventListener(name, fn));
      copies.forEach((copy) => copy.remove());
    };
  }, [ref]);
}

/** A div that auto-advances, for rows rendered by server components. */
export default function AutoAdvance(props: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  useAutoAdvance(ref);
  return <div ref={ref} {...props} />;
}
