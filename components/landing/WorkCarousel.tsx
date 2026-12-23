"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Swipeable row with arrows and dots. The row itself is native scroll-snap. */
export default function WorkCarousel({ label, count, children }: { label: string; count: number; children: ReactNode }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [{ index, atStart, atEnd }, setPosition] = useState({ index: 0, atStart: true, atEnd: false });

  const step = () => {
    const [first, second] = trackRef.current!.children as unknown as HTMLElement[];
    return second.offsetLeft - first.offsetLeft;
  };
  const sync = useCallback(() => {
    const track = trackRef.current!;
    setPosition({
      index: Math.min(count - 1, Math.max(0, Math.round(track.scrollLeft / step()))),
      atStart: track.scrollLeft < 4,
      atEnd: track.scrollLeft > track.scrollWidth - track.clientWidth - 4,
    });
  }, [count]);
  const go = (delta: number) => trackRef.current!.scrollTo({ left: (index + delta) * step() });

  useEffect(() => {
    const observer = new ResizeObserver(sync);
    observer.observe(trackRef.current!);
    return () => observer.disconnect();
  }, [sync]);

  return (
    <div className="lp2-work-carousel">
      <ul ref={trackRef} className="lp2-track" tabIndex={0} aria-label={label} onScroll={sync}>{children}</ul>
      <div className="lp-container lp2-carousel-nav">
        <button type="button" className="lp2-arrow" aria-label="Previous app" disabled={atStart} onClick={() => go(-1)}><Chevron d="M15 18l-6-6 6-6" /></button>
        <div className="lp2-dots" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => <span key={i} className={cn(i === index && "is-on")} />)}
        </div>
        <button type="button" className="lp2-arrow" aria-label="Next app" disabled={atEnd} onClick={() => go(1)}><Chevron d="M9 18l6-6-6-6" /></button>
      </div>
    </div>
  );
}

function Chevron({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
  );
}
