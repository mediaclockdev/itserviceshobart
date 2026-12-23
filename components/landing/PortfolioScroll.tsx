"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Pins the projects and moves them sideways as the page scrolls. On phones the CSS shows a normal list. */
export default function PortfolioScroll({ header, children }: { header: ReactNode; children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current!;
    const track = trackRef.current!;
    const progress = progressRef.current!;
    const phone = matchMedia("(max-width: 700px)");
    let travel = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (phone.matches) return;
      const maxScroll = section.offsetHeight - innerHeight;
      const moved = Math.min(maxScroll, Math.max(0, -section.getBoundingClientRect().top));
      const ratio = maxScroll > 0 ? moved / maxScroll : 0;
      track.style.transform = `translate3d(${-travel * ratio}px,0,0)`;
      progress.style.width = `${ratio * 100}%`;
    };
    const measure = () => {
      travel = phone.matches ? 0 : Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);
      section.style.height = phone.matches ? "auto" : `${innerHeight + travel}px`;
      update();
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };

    measure();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section ref={sectionRef} className="wl-portfolio-scroll" id="work">
      <div className="wl-portfolio-sticky">
        {header}
        <div ref={trackRef} className="wl-portfolio-track">{children}</div>
        <div className="wl-portfolio-note">Scroll to explore projects ↓</div>
        <div className="wl-portfolio-foot"><span ref={progressRef} /></div>
      </div>
    </section>
  );
}
