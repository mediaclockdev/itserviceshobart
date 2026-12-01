"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Marks an element as shown once its top edge is this far down the screen. The CSS does the animating. */
function showAt(percent: number) {
  return (element: HTMLElement | null) => {
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also show anything already scrolled past, such as after following an anchor link.
        if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) return;
        element.dataset.shown = "";
        observer.disconnect();
      },
      { rootMargin: `0px 0px ${percent - 100}% 0px` },
    );
    observer.observe(element);
    return () => observer.disconnect();
  };
}

const showWords = showAt(85);
const showBlock = showAt(95);

type RevealProps = { as?: "div" | "li" | "article"; className?: string; children: ReactNode };

/** Fades a block up as it scrolls into view. */
export default function Reveal({ as: Tag = "div", className, children }: RevealProps) {
  return <Tag ref={showBlock} className={cn("reveal-block", className)}>{children}</Tag>;
}

/** Slides text up one word at a time. Use inside a heading. */
export function RevealWords({ text }: { text: string }) {
  return (
    <span ref={showWords} className="reveal-words">
      {text.split(" ").map((word, i) => (
        // The space sits between the words, so lines still wrap and screen readers read it normally.
        <span key={i}>
          {i > 0 && " "}
          <span className="reveal-mask">
            <span className="reveal-word" style={{ "--i": i } as CSSProperties}>{word}</span>
          </span>
        </span>
      ))}
    </span>
  );
}

/** Brings text to full colour one word at a time as the page scrolls. Use inside a paragraph. */
export function ScrollWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <span className="scroll-words" style={{ "--n": words.length } as CSSProperties}>
      {words.map((word, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>{i > 0 && " "}{word}</span>
      ))}
    </span>
  );
}
