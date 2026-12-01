"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "@/components/ui/icons";
import Reveal from "@/components/ui/Reveal";
import type { ServicePageContent } from "@/content/service-pages/types";
import { cn } from "@/lib/cn";

type OfferingCardsProps = {
  id: string;
  label: string;
  items: ServicePageContent["offerings"]["items"];
};

/** Image cards that scroll past a pinned summary of the current one. Small screens show a plain list. */
export default function OfferingCards({ id, label, items }: OfferingCardsProps) {
  const cardsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const cards = Array.from(cardsRef.current?.children ?? []);
    // A card becomes active when it crosses a line 40% down the screen. Between cards, the last one stays active.
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setActive(cards.indexOf(entry.target));
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pinned:grid pinned:grid-cols-[1fr_2fr] pinned:gap-10">
      <div className="hidden pinned:block">
        <div className="sticky top-16">
          <p aria-hidden="true" className="text-8xl leading-none text-silver">
            {String(active + 1).padStart(2, "0")}
          </p>

          <nav aria-label={label} className="mt-6 flex flex-col">
            {items.map((item, i) => (
              <a
                key={item.title}
                href={`#${id}-${i}`}
                aria-current={i === active ? "true" : undefined}
                className={cn(
                  "flex min-h-9 items-center gap-4 tracking-tight before:shrink-0 before:bg-current",
                  i === active
                    ? "text-xl font-bold before:h-1 before:w-9"
                    : "text-lg text-slate before:mr-3 before:h-0.5 before:w-6 hover:text-orange-strong",
                )}
              >
                {item.title}
              </a>
            ))}
          </nav>

          {/* Repeats the active card's text, which screen readers get from the card itself. */}
          <div aria-hidden="true" className="mt-8">
            <p className="heading-item">{items[active].title}</p>
            <p className="mt-3 body-text text-slate">{items[active].paragraphs[0]}</p>
          </div>
        </div>
      </div>

      <div ref={cardsRef} className="flex flex-col gap-14 pinned:gap-32">
        {items.map(({ title, image, paragraphs: [summary, ...details], points }, i) => (
          <article key={title} id={`${id}-${i}`} className="scroll-mt-16 md:grid md:grid-cols-2 md:gap-16 pinned:block">
            <Reveal className="relative aspect-6/5 overflow-hidden md:aspect-auto pinned:aspect-6/5 rounded-feature">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 80rem) 760px, (min-width: 48rem) 65vw, 100vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal>
              <div className="mt-6 md:mt-0 pinned:sr-only">
                <h3 className="heading-item">{title}</h3>
                <p className="mt-3 body-text text-slate">{summary}</p>
              </div>
              {details.map((paragraph) => (
                <p key={paragraph} className="mt-4 body-text text-slate pinned:mt-6">{paragraph}</p>
              ))}
              <ul className="mt-5 flex flex-col gap-2.5 font-semibold pinned:flex-row pinned:flex-wrap pinned:gap-x-6">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <CheckIcon className="size-5 shrink-0 text-orange-strong" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </article>
        ))}
      </div>
    </div>
  );
}
