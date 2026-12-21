"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import { reviews } from "@/content/home";
import { cn } from "@/lib/cn";
import { ArrowIcon } from "@/components/ui/icons";

const AVATAR_COLOURS = ["bg-[#7b5aa6]", "bg-[#3f7a6a]", "bg-[#55709c]", "bg-[#a0623f]", "bg-[#5b6b7a]", "bg-[#8a4f6d]", "bg-[#8c7a2e]"];

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-7 shrink-0">
      <path fill="#4285F4" d="M43.61 24.46c0-1.36-.12-2.66-.35-3.92H24v7.43h11a9.4 9.4 0 0 1-4.08 6.15v5.08h6.62c3.86-3.56 6.07-8.79 6.07-14.74z" />
      <path fill="#34A853" d="M24 44c5.5 0 10.13-1.82 13.51-4.8l-6.62-5.08c-1.84 1.23-4.19 1.96-6.89 1.96-5.32 0-9.83-3.59-11.44-8.42H5.73v5.24A20 20 0 0 0 24 44z" />
      <path fill="#FBBC05" d="M12.56 27.66a12.02 12.02 0 0 1 0-7.32V15.1H5.73a20 20 0 0 0 0 17.8l6.83-5.24z" />
      <path fill="#EA4335" d="M24 11.92c3 0 5.69 1.03 7.8 3.06l5.85-5.85C34.11 5.85 29.49 4 24 4A20 20 0 0 0 5.73 15.1l6.83 5.24C14.17 15.51 18.68 11.92 24 11.92z" />
    </svg>
  );
}

function VerifiedTick() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="Posted on Google" className="size-[18px] shrink-0">
      <title>Posted on Google</title>
      {/* Three overlapping rounded squares make the scalloped edge. */}
      <g fill="#4285F4">
        {[0, 30, 60].map((angle) => (
          <rect key={angle} x="4" y="4" width="16" height="16" rx="2" transform={`rotate(${angle} 12 12)`} />
        ))}
      </g>
      <path d="m8 12.3 2.7 2.7L16 9.6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Review cards drifting sideways in a seamless loop. Swipe or drag to move them by hand. */
/** Width of one full set of cards. The list holds two sets, so jumping back by this is invisible. */
const loopWidth = (list: HTMLElement) =>
  (list.children[reviews.length] as HTMLElement).offsetLeft - (list.children[0] as HTMLElement).offsetLeft;

export default function ReviewCarousel({ googleBadges = false }: { googleBadges?: boolean }) {
  const listRef = useRef<HTMLUListElement>(null);
  // Drifts slowly and continuously, looping seamlessly over the second set of cards. Snapping is off while it
  // drifts, as it would pull each frame back. Eases to a stop while hovered, touched or focused, and eases back
  // up after; off with reduced motion.
  const paused = useRef(false);
  // Distance still to travel from an arrow press; the drift loop eases through it.
  const nudge = useRef(0);
  const animated = useRef(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    animated.current = true;
    const list = listRef.current!;
    const SPEED = 40; // pixels per second
    let frame = 0;
    let last = 0;
    let speed = 0;
    let pos = list.scrollLeft;
    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      // Someone scrolled by hand: carry on from where they left it.
      if (Math.abs(list.scrollLeft - pos) > 2) pos = list.scrollLeft;
      speed += ((paused.current ? 0 : SPEED) - speed) * Math.min(1, dt * 4);
      const step = nudge.current * Math.min(1, dt * 8);
      nudge.current = Math.abs(nudge.current - step) < 0.5 ? 0 : nudge.current - step;
      if (speed > 0.5 || step) {
        list.style.scrollSnapType = "none";
        pos += speed * dt + step;
        const loop = loopWidth(list);
        if (pos >= loop) pos -= loop;
        if (pos < 0) pos += loop;
        list.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  const pause = () => (paused.current = true);
  // Touch brings snapping back, so a swipe lands on a card. Hover leaves it off, as snapping would jerk the row.
  const pauseForTouch = () => {
    paused.current = true;
    listRef.current?.style.removeProperty("scroll-snap-type");
  };
  const resume = () => (paused.current = false);

  // One card back or forward. Through the drift loop when it runs, so the two don't fight; otherwise a plain scroll.
  const move = (direction: 1 | -1) => {
    const list = listRef.current!;
    const card = (list.children[1] as HTMLElement).offsetLeft - (list.children[0] as HTMLElement).offsetLeft;
    if (animated.current) nudge.current += direction * card;
    else list.scrollBy({ left: direction * card, behavior: "smooth" });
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

  return (
    <div onMouseEnter={pause} onMouseLeave={resume} onTouchStart={pauseForTouch} onTouchEnd={resume} onFocus={(e) => e.target.matches(":focus-visible") && pause()}
      onBlur={() => !listRef.current?.parentElement?.matches(":hover") && resume()}>
      {/* Scrollbar hidden; the arrows, swipe or trackpad scroll it. */}
      <ul
        ref={listRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="-mx-4 flex cursor-grab snap-x select-none active:cursor-grabbing snap-mandatory scroll-px-4 gap-3 overflow-x-auto overflow-y-hidden px-4 pb-4 [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden"
      >
        {/* Drawn twice for the seamless loop; the copy is hidden from screen readers. */}
        {[...reviews, ...reviews].map((review, j) => {
          const i = j % reviews.length;
          return (
          <li key={j} aria-hidden={j >= reviews.length || undefined} className="flex w-[85%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]">
            {/* Compact Google-style card: 40px avatar, name, G logo, star row with date, text clamped to 4 lines. */}
            <article className="flex w-full flex-col rounded-xl border border-[#dfe3e7] bg-white p-4 text-[#202124] shadow-[0_2px_6px_rgb(3_20_37/.02)] sm:p-5">
              <div className="flex items-center gap-3">
                {review.image ? (
                  <Image src={review.image} alt="" width={40} height={40} className="size-10 shrink-0 rounded-full object-cover" />
                ) : (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-full text-lg font-semibold text-white",
                      AVATAR_COLOURS[i % AVATAR_COLOURS.length],
                    )}
                  >
                    {review.placeholder ? "CAJMRS"[i % 6] : review.name[0]}
                  </span>
                )}
                <p className="min-w-0 flex-1 text-[15px] leading-snug font-bold">{review.name}</p>
                {googleBadges && !review.placeholder && <GoogleG />}
              </div>
              <div className="mt-3.5 mb-3 flex flex-wrap items-center gap-2.5">
                <p role="img" aria-label="5 out of 5 stars" className="text-base leading-none tracking-[.1em] text-[#fbbc04]">★★★★★</p>
                {googleBadges && !review.placeholder && <VerifiedTick />}
                {review.date && !(googleBadges && review.sampleDate) && <p className="text-xs whitespace-nowrap text-[#5f6368]">{review.date}</p>}
              </div>
              <p className="line-clamp-4 text-sm leading-[1.65] text-[#3c4043]">{review.text}</p>
              {review.placeholder && <p className="mt-auto pt-3 text-xs text-[#5f6368]">Example only · Replace with a real review</p>}
            </article>
          </li>
          );
        })}
      </ul>

      <div className="mt-4 flex justify-center gap-3">
        {([[-1, "Previous review"], [1, "Next review"]] as const).map(([direction, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => move(direction)}
            aria-label={label}
            className="grid size-11 place-items-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:border-orange hover:text-orange"
          >
            <ArrowIcon className={cn("size-5", direction < 0 && "rotate-180")} />
          </button>
        ))}
      </div>
    </div>
  );
}
