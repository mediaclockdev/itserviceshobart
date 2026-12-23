"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const DELAY = 5_000;

/** Pages through the reviews every 5s, except while hovered, touched or focused, or with reduced motion. */
export default function ReviewSlider({ count, children }: { count: number; children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const [perView, setPerView] = useState(count);
  const [page, setPage] = useState(0);
  const pages = Math.ceil(count / perView);

  // The CSS sets how many fit at each screen size.
  useEffect(() => {
    const root = rootRef.current!;
    const observer = new ResizeObserver(() => setPerView(Number(getComputedStyle(root).getPropertyValue("--cur")) || 1));
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const goTo = (next: number) => {
    const slide = trackRef.current!.children[next * perView] as HTMLElement;
    trackRef.current!.scrollTo({ left: slide.offsetLeft });
  };

  const onScroll = () => {
    const track = trackRef.current!;
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    setPage(atEnd ? pages - 1 : Math.min(pages - 1, Math.round(track.scrollLeft / track.clientWidth)));
  };

  useEffect(() => {
    if (pages < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => !paused.current && goTo((page + 1) % pages), DELAY);
    return () => clearInterval(timer);
  }); // restarts after each move, so a page picked by hand also gets its full time

  const pause = () => { paused.current = true; };
  const resume = () => { paused.current = false; };

  return (
    <div
      ref={rootRef}
      className="mc-slider lp-review-slider"
      style={{ "--pv": 4, "--pv-md": 2, "--pv-sm": 1, "--gap": "20px" } as CSSProperties}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client Feedback"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
      onFocus={pause}
      onBlur={resume}
    >
      <div ref={trackRef} className="mc-slider-track" tabIndex={0} onScroll={onScroll}>{children}</div>
      <div className="mc-slider-dots" hidden={pages < 2}>
        {Array.from({ length: pages }, (_, i) => (
          <button key={i} type="button" aria-label={`Show ${i + 1} of ${pages}`} aria-current={i === page} onClick={() => goTo(i)} />
        ))}
      </div>
    </div>
  );
}
