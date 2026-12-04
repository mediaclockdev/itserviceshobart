"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

const MAX_DEG = 8;

/**
 * Lifts and tilts toward the mouse in 3D on hover, with a deeper shadow. Mark parts to float above the card with `data-depth`.
 * Tailwind's hover only applies to devices that can hover, and the tilt is skipped with reduced motion.
 */
export default function TiltCard({ className, children }: { className?: string; children: ReactNode }) {
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    card.style.setProperty("--ry", `${x * MAX_DEG * 2}deg`);
    card.style.setProperty("--rx", `${-y * MAX_DEG * 2}deg`);
  };
  const leave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty("--rx");
    event.currentTarget.style.removeProperty("--ry");
  };

  return (
    <div onPointerMove={move} onPointerLeave={leave} className={cn(
        "transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(.23,1,.32,1)] [transform-style:preserve-3d]",
        "hover:shadow-[0_40px_70px_-20px_rgb(241_90_38/.28),0_18px_30px_-12px_rgb(10_26_37/.18)]",
        "motion-safe:hover:[transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))_translateY(-8px)_scale(1.02)]",
        "[&_[data-depth]]:transition-transform [&_[data-depth]]:duration-500 motion-safe:hover:[&_[data-depth]]:[transform:translateZ(40px)]",
        className,
      )}>
      {children}
    </div>
  );
}
