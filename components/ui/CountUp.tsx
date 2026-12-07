"use client";

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 1500;

/**
 * Counts a number up ("8+" runs 0+ → 8+), or types a word out, each time it scrolls into view.
 * Shows the final value straight away with reduced motion, and to search engines and screen readers.
 */
export default function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const match = /^(\d+)(.*)$/.exec(value);
    const at = (progress: number) =>
      match ? `${Math.floor(Number(match[1]) * progress)}${match[2]}` : value.slice(0, Math.floor(progress * value.length));
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) return setShown(at(0));
        if (entry.intersectionRatio < 0.25) return;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / DURATION_MS, 1);
          setShown(p < 1 ? at(1 - Math.pow(1 - p, 1.35)) : value);
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: [0, 0.25] },
    );
    observer.observe(ref.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      {/* Keeps the line's height while a word is typed from empty. */}
      <span aria-hidden="true">{shown || " "}</span>
    </p>
  );
}
