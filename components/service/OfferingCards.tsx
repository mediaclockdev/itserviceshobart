"use client";

import { SliderDots, useAutoAdvance } from "@/components/ui/AutoAdvance";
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
  /** Below md, show the cards as a sideways swipe row instead of a list. */
  swipe?: boolean;
};

/** Image cards that scroll past a pinned summary of the current one. Small screens show a plain list. */
export default function OfferingCards({ id, label, items, swipe = false }: OfferingCardsProps) {
  const cardsRef = useRef<HTMLDivElement>(null);
  const slider = useAutoAdvance(cardsRef);
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const list = cardsRef.current;
      const bar = barRef.current;
      if (!list || !bar) return;
      const line = innerHeight * 0.4;

      // The active card is the last one whose top has passed a line 40% down the screen, or the first card before any has.
      // Worked out from positions on every scroll, as an IntersectionObserver on a thin line misses fast scrolls.
      let next = 0;
      // Index from the card's id, as the phone auto-advance reorders the cards.
      Array.from(list.children).forEach((card) => {
        if (card.getBoundingClientRect().top <= line) next = Math.max(next, Number(card.id.split("-").pop()));
      });
      setActive(next);

      // Orange bar on the screen's left edge, like the About page's Capabilities. It fills while the cards scroll past.
      const box = list.getBoundingClientRect();
      bar.style.setProperty("--progress", String(Math.min(Math.max((line - box.top) / box.height, 0), 1)));
      // Clip the bar to its section, so it never runs over the next one.
      const section = list.closest("section")?.getBoundingClientRect() ?? box;
      const top = Math.max(section.top, 0);
      const bottom = Math.max(innerHeight - section.bottom, 0);
      bar.style.clipPath = `inset(${top}px 0 ${bottom}px 0)`;
      bar.style.opacity = section.top < innerHeight && section.bottom > 0 ? "1" : "0";
    };
    const requestUpdate = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <div className="pinned:grid pinned:grid-cols-[2fr_3fr] pinned:gap-16">
      <div
        ref={barRef}
        aria-hidden="true"
        className="fixed inset-y-0 left-0 z-10 hidden w-1 opacity-0 transition-opacity pinned:block"
      >
        <div className="h-full origin-top scale-y-(--progress) bg-orange" />
      </div>
      <div className="hidden pinned:block">
        <div className="sticky top-8 roomy:top-16">
          <p aria-hidden="true" className="text-7xl font-bold leading-none tracking-tight text-slate roomy:text-9xl">
            {String(active + 1).padStart(2, "0")}
          </p>

          <nav aria-label={label} className="mt-4 flex flex-col roomy:mt-8">
            {items.map((item, i) => (
              <a
                key={item.title}
                href={`#${id}-${i}`}
                aria-current={i === active ? "true" : undefined}
                className={cn(
                  "flex items-center gap-4 py-1.5 tracking-tight before:h-0.5 before:shrink-0 before:bg-current",
                  i === active
                    ? "text-2xl font-bold before:w-9"
                    : "text-lg text-slate before:mr-3 before:w-6 hover:text-orange-strong",
                )}
              >
                {item.title}
              </a>
            ))}
          </nav>

          {/* Repeats the active card's text, which screen readers get from the card itself. */}
          <div aria-hidden="true" className="mt-4 roomy:mt-8">
            <p className="heading-card">{items[active].title}</p>
            <p className="mt-3 body-text text-slate">{items[active].paragraphs[0]}</p>
          </div>
        </div>
      </div>

      <div
        ref={cardsRef}
        className={cn(
          "flex flex-col gap-10 md:gap-14 pinned:gap-32",
          swipe && "max-md:-mx-4 max-md:snap-x max-md:snap-mandatory max-md:scroll-px-4 max-md:flex-row max-md:gap-4 max-md:overflow-x-auto max-md:overflow-y-hidden max-md:px-4 max-md:pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        )}
      >
        {items.map(({ title, image, mobileImage, paragraphs: [summary, ...details], points }, i) => (
          <article key={title} id={`${id}-${i}`} className={cn("scroll-mt-16 md:grid md:grid-cols-2 md:gap-16 pinned:block", swipe && "max-md:w-[85%] max-md:shrink-0 max-md:snap-start")}>
            <Reveal className="relative aspect-video overflow-hidden md:aspect-4/3 md:self-center rounded-feature">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 80rem) 670px, (min-width: 48rem) 55vw, 100vw"
                className={cn("object-cover", mobileImage && "max-md:hidden")}
              />
              {/* Phones get their own crop when there is one; hidden images aren't downloaded. */}
              {mobileImage && (
                <Image src={mobileImage.src} alt={mobileImage.alt} fill sizes="100vw" className="object-cover md:hidden" />
              )}
            </Reveal>
            <Reveal>
              <div className="mt-6 md:mt-0 pinned:sr-only">
                <h3 className="heading-card">{title}</h3>
                <p className="mt-3 body-text text-slate">{summary}</p>
              </div>
              {details.map((paragraph) => (
                <p key={paragraph} className="mt-4 body-text text-slate pinned:mt-6">{paragraph}</p>
              ))}
              {points.length > 0 && (
              <ul className="mt-5 flex flex-col gap-2.5 font-semibold pinned:flex-row pinned:flex-wrap pinned:gap-x-6">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <CheckIcon className="size-5 shrink-0 text-orange-strong" />
                    {point}
                  </li>
                ))}
              </ul>
              )}
            </Reveal>
          </article>
        ))}
      </div>
      {swipe && <SliderDots {...slider} label={label} />}
    </div>
  );
}
