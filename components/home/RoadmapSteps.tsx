"use client";

import Image from "next/image";
import { useId, useState } from "react";
import Collapse from "@/components/ui/Collapse";
import ImageStack from "@/components/ui/ImageStack";
import type { RoadmapStep } from "@/content/home";
import { cn } from "@/lib/cn";

/** `dark` swaps the colours for dark sections. */
export default function RoadmapSteps({ steps, dark = false }: { steps: RoadmapStep[]; dark?: boolean }) {
  const id = useId();
  const [active, setActive] = useState(0);

  return (
    <div className="grid items-center gap-6 md:gap-10 lg:grid-cols-2 lg:gap-16">
      <ol className={cn("border-l-2 max-lg:order-last", dark ? "border-white/30" : "border-navy")}>
        {steps.map((step, i) => {
          const open = i === active;
          return (
            <li
              key={step.title}
              className={cn(
                // The orange marker grows down the open step.
                "relative py-1.5 pl-5 md:py-2.5 md:pl-9 lg:py-4 before:absolute before:top-3 before:-left-1 before:w-1.5 before:bg-orange before:transition-[height] before:duration-500 before:ease-[cubic-bezier(.22,.61,.36,1)]",
                open ? "before:h-[calc(100%-1.5rem)]" : "before:h-0",
              )}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`${id}-${i}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={cn(
                    "flex w-full cursor-pointer items-baseline gap-3 md:gap-4 py-1.5 text-left text-xl md:text-2xl lg:py-0 tracking-tight transition-[font-size,color] duration-500 ease-[cubic-bezier(.22,.61,.36,1)]",
                    open ? "font-extrabold md:text-[2.125rem]" : cn("font-semibold hover:text-orange-strong md:text-3xl", dark ? "text-white/70" : "text-navy"),
                  )}
                >
                  <span aria-hidden="true" className={cn("text-base font-normal", dark ? "text-fog" : "text-slate")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {step.title}
                </button>
              </h3>
              <Collapse open={open} id={`${id}-${i}`} className="transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,.61,.36,1)]">
                <p
                  className={cn(
                    "max-w-lg pt-2 md:pt-4 text-base md:text-lg leading-relaxed transition-[opacity,translate] duration-500",
                    dark ? "text-fog" : "text-slate",
                    open ? "opacity-100" : "translate-y-2 opacity-0",
                  )}
                >{step.description}</p>
                {/* Phones show each step's image inside it; from lg the stack beside the list takes over. */}
                <div className="relative mt-4 aspect-video overflow-hidden rounded-card lg:hidden">
                  <Image src={step.image.src} alt={step.image.alt} fill sizes="100vw" className="object-cover" />
                </div>
              </Collapse>
            </li>
          );
        })}
      </ol>

      <ImageStack
        images={steps.map((step) => step.image)}
        active={active}
        sizes="(min-width: 80rem) 558px, (min-width: 64rem) 50vw, 100vw"
        className="aspect-square rounded-feature rounded-bl-[44%] max-lg:hidden"
      />
    </div>
  );
}
