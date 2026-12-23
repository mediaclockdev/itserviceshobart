"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { landingImage } from "@/lib/landing";

const FADE = 140; // ms the old copy fades for before the new copy replaces it

export type Solution = { tab: string; title: string; description: string; benefits: string[]; image: string; alt: string };

export default function SolutionTabs({ solutions }: { solutions: Solution[] }) {
  const [active, setActive] = useState(0); // the tab
  const [shown, setShown] = useState(0); // the copy, which follows after the fade
  const tabsRef = useRef<HTMLDivElement>(null);
  const changing = active !== shown;
  const solution = solutions[shown];

  useEffect(() => {
    const timer = setTimeout(() => setShown(active), FADE);
    return () => clearTimeout(timer);
  }, [active]);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + solutions.length) % solutions.length;
    setActive(next);
    (tabsRef.current!.children[next] as HTMLElement).focus();
  };

  return (
    <div className="wl-solution-panel">
      <div ref={tabsRef} className="wl-solution-tabs" role="tablist" aria-label="Technology solutions" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {solutions.map(({ tab }, i) => (
          <button
            key={tab}
            id={`solution-tab-${i}`}
            className={cn("wl-solution-tab", i === active && "wl-active")}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="solution-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div id="solution-panel" role="tabpanel" aria-labelledby={`solution-tab-${active}`} className={cn("wl-solution-copy", changing && "wl-is-changing")}>
        <h3>{solution.title}</h3>
        <p>{solution.description}</p>
        <div className="wl-checks" style={{ gridTemplateColumns: "1fr" }}>
          {solution.benefits.map((benefit) => <span key={benefit}>{benefit}</span>)}
        </div>
        <a className="wl-btn" href="#contact">Let’s Explore ↗</a>
      </div>
      <div className="wl-solution-photo">
        <Image src={landingImage(solution.image)} alt={solution.alt} width={900} height={700} className={cn(changing && "wl-is-changing")} />
      </div>
    </div>
  );
}
