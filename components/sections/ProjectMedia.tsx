"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { caseStudyHref, type Project } from "@/content/projects";
import { ArrowIcon } from "@/components/ui/icons";

/** Project image. Its silent video plays on hover, or on tap for touch screens. */
/** With a case study, the whole image links to it and shows the Explore pill. */
export default function ProjectMedia({ image, video, caseStudy }: Pick<Project, "image" | "video" | "caseStudy">) {
  const ref = useRef<HTMLVideoElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  /** Moves the Explore pill to the cursor. Set straight on the element, so moving the mouse doesn't re-render. */
  function follow(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !pill.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    pill.current.style.translate = `${event.clientX - box.left}px ${event.clientY - box.top}px`;
  }

  function play() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Leaving before the video loads rejects play(). The image stays visible, so there's nothing to handle.
    ref.current?.play().catch(() => {});
  }

  function stop() {
    const player = ref.current;
    if (!player) return;
    player.pause();
    delete player.dataset.playing;
    // Only rewind a loaded video.
    if (player.readyState > 0) player.currentTime = 0;
  }

  return (
    <div
      className="group relative aspect-4/3 md:aspect-5/6 overflow-hidden rounded-card bg-navy"
      onPointerMove={follow}
      // A tap also fires enter and leave, so hover only follows a mouse or pen.
      onPointerEnter={(event) => {
        follow(event);
        if (event.pointerType !== "touch") play();
      }}
      onPointerLeave={(event) => event.pointerType !== "touch" && stop()}
      onPointerUp={(event) => {
        // Scrolling cancels the pointer, so this only runs for taps.
        if (event.pointerType !== "touch") return;
        if (ref.current?.paused) play();
        else stop();
      }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 80rem) 542px, (min-width: 48rem) 50vw, 100vw"
        className="object-cover"
      />
      <video
        ref={ref}
        src={video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={(event) => {
          event.currentTarget.dataset.playing = "";
        }}
        className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 data-playing:opacity-100"
      />
      {caseStudy && (
        <Link
          href={caseStudyHref(caseStudy)}
          aria-label={`Explore the ${caseStudy.name} case study`}
          className="absolute inset-0 z-10"
        />
      )}
      {/* Follows the cursor; mouse and pen only. -50% centres it on the pointer. */}
      {caseStudy && (
      <span
        ref={pill}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-20 hidden [@media(hover:hover)]:block"
      >
        <span className="flex -translate-x-1/2 -translate-y-1/2 scale-75 items-center gap-3 rounded-full border border-white/70 bg-black/75 px-7 py-4 text-sm font-extrabold tracking-[.08em] whitespace-nowrap text-white uppercase opacity-0 backdrop-blur-sm transition-[opacity,scale] duration-300 group-hover:scale-100 group-hover:opacity-100">
          Explore <ArrowIcon className="size-4 -rotate-45" />
        </span>
      </span>
      )}
    </div>
  );
}
