"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Project } from "@/content/projects";

/** Project image. Its silent video plays on hover, or on tap for touch screens. */
export default function ProjectMedia({ image, video }: Pick<Project, "image" | "video">) {
  const ref = useRef<HTMLVideoElement>(null);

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
      className="relative aspect-5/6 overflow-hidden rounded-card bg-navy"
      // A tap also fires enter and leave, so hover only follows a mouse or pen.
      onPointerEnter={(event) => event.pointerType !== "touch" && play()}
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
    </div>
  );
}
