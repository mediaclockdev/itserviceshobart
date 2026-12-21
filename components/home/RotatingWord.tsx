"use client";

import { useEffect, useState } from "react";

/** Cycles through `words`, each sliding up into view. Screen readers get the first word only. */
export default function RotatingWord({ words, interval = 2500 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <>
      <span className="sr-only">{words[0]}</span>
      {/* Every word sits in the same grid cell, so the slot keeps the widest word's width and nothing around it moves. */}
      <span aria-hidden="true" className="inline-grid overflow-hidden text-left pb-[0.12em] -mb-[0.12em] align-bottom">
        {words.map((word, n) => (
          <span
            key={n === i ? `on-${i}` : n}
            className={n === i ? "col-start-1 row-start-1 text-orange animate-[reveal-word_.6s_cubic-bezier(.22,1,.36,1)]" : "invisible col-start-1 row-start-1"}
          >
            {word}
          </span>
        ))}
      </span>
    </>
  );
}
