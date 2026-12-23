"use client";

import { useEffect, useRef, type ReactNode } from "react";

const DELAY = 4_000;

/** Moves on one review every 4s, except while hovered, touched or focused, or with reduced motion. */
export default function ReviewTrack({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  const next = () => {
    const track = trackRef.current!;
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 5;
    const [first, second] = track.children as unknown as HTMLElement[];
    if (atEnd) track.scrollTo({ left: 0 });
    else track.scrollBy({ left: second.offsetLeft - first.offsetLeft });
  };

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => !paused.current && next(), DELAY);
    return () => clearInterval(timer);
  }, []);

  const pause = () => { paused.current = true; };
  const resume = () => { paused.current = false; };

  return (
    <div
      className="wl-google-reviews-wrapper"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
      onFocus={pause}
      onBlur={resume}
    >
      <div ref={trackRef} className="wl-google-reviews-track">{children}</div>
      <button className="wl-google-review-next" type="button" aria-label="Next reviews" onClick={next}>›</button>
    </div>
  );
}
