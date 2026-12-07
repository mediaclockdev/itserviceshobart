"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import { reviews } from "@/content/home";
import { cn } from "@/lib/cn";

const AVATAR_COLOURS = ["bg-[#7b5aa6]", "bg-[#3f7a6a]", "bg-[#55709c]", "bg-[#a0623f]", "bg-[#5b6b7a]", "bg-[#8a4f6d]"];
const pad = (n: number) => String(n).padStart(2, "0");

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" aria-label="Google review" role="img" className="size-7 shrink-0">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/** Review cards in a sideways scroller with a progress bar, a "01-03 / 06" counter and arrows. */
export default function ReviewCarousel() {
  const listRef = useRef<HTMLUListElement>(null);
  const [view, setView] = useState({ first: 0, shown: 3, progress: 0 });

  // Works out which cards are in view from the scroll position.
  useEffect(() => {
    const list = listRef.current!;
    const update = () => {
      const card = list.children[0] as HTMLElement;
      const step = (list.children[1] as HTMLElement).offsetLeft - card.offsetLeft;
      const shown = Math.max(1, Math.round((list.clientWidth + step - card.offsetWidth) / step));
      const max = list.scrollWidth - list.clientWidth;
      setView({
        first: Math.min(Math.round(list.scrollLeft / step), reviews.length - shown),
        shown,
        progress: max > 0 ? list.scrollLeft / max : 0,
      });
    };
    update();
    list.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      list.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (direction: 1 | -1) => {
    const list = listRef.current!;
    const step = (list.children[1] as HTMLElement).offsetLeft - (list.children[0] as HTMLElement).offsetLeft;
    // A whole page at a time, like the arrows on the design.
    list.scrollBy({ left: direction * step * view.shown, behavior: "smooth" });
  };

  // Mouse drag, as touch and trackpads already scroll. Snapping is paused while dragging, then picks the nearest card.
  const drag = useRef<{ x: number; left: number } | null>(null);
  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
    event.currentTarget.style.scrollSnapType = "none";
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    if (drag.current) event.currentTarget.scrollLeft = drag.current.left - (event.clientX - drag.current.x);
  };
  const onPointerUp = (event: PointerEvent<HTMLUListElement>) => {
    if (!drag.current) return;
    drag.current = null;
    event.currentTarget.style.removeProperty("scroll-snap-type");
  };

  const atStart = view.first === 0;
  const atEnd = view.first + view.shown >= reviews.length;
  const barWidth = (view.shown / reviews.length) * 100;

  return (
    <div>
      {/* Scrollbar hidden; the arrows, swipe or trackpad scroll it. */}
      <ul
        ref={listRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="-mx-4 flex cursor-grab snap-x select-none active:cursor-grabbing snap-mandatory scroll-px-4 gap-6 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:gap-8 [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review, i) => (
          <li key={i} className="flex w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]">
            <article className="flex w-full flex-col gap-5 rounded-card border border-line bg-white p-6 shadow-card md:p-8">
              <div className="flex items-center gap-4">
                {review.image ? (
                  <Image src={review.image} alt="" width={64} height={64} className="size-16 shrink-0 rounded-full object-cover" />
                ) : (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-16 shrink-0 place-items-center rounded-full text-2xl font-bold text-white",
                      AVATAR_COLOURS[i % AVATAR_COLOURS.length],
                    )}
                  >
                    {review.placeholder ? "CAJMRS"[i % 6] : review.name[0]}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xl font-bold">{review.name}</p>
                  {review.placeholder ? (
                    <span className="mt-1 inline-block rounded-md border border-line px-2 py-0.5 text-sm font-semibold text-slate">
                      Sample placeholder
                    </span>
                  ) : (
                    <p className="text-slate">{review.date}</p>
                  )}
                </div>
                <GoogleG />
              </div>
              <p role="img" aria-label="5 out of 5 stars" className="text-3xl leading-none text-star">★★★★★</p>
              <p className="body-text flex-1">{review.text}</p>
              <p className="text-slate">{review.placeholder ? "Example only · Replace with a real review" : "Review excerpt"}</p>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-center justify-between gap-6">
        <div aria-hidden="true" className="relative h-1 w-24 overflow-hidden sm:w-40 rounded-full bg-line md:w-72">
          <span
            className="absolute inset-y-0 rounded-full bg-ink transition-[left] duration-300"
            style={{ width: `${barWidth}%`, left: `${view.progress * (100 - barWidth)}%` }}
          />
        </div>
        <div className="flex items-center gap-3 md:gap-6">
          <p aria-live="polite" className="whitespace-nowrap tracking-wider text-slate tabular-nums">
            {pad(view.first + 1)}
            {view.shown > 1 && `-${pad(view.first + view.shown)}`} / {pad(reviews.length)}
          </p>
          {([-1, 1] as const).map((direction) => {
            const disabled = direction < 0 ? atStart : atEnd;
            return (
              <button
                key={direction}
                type="button"
                onClick={() => go(direction)}
                disabled={disabled}
                aria-label={direction < 0 ? "Previous reviews" : "Next reviews"}
                className="grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-white text-2xl transition-colors hover:border-ink disabled:cursor-default disabled:opacity-40 disabled:hover:border-line sm:size-14 md:size-16"
              >
                <ArrowIcon className={cn("size-6", direction < 0 && "rotate-180")} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
