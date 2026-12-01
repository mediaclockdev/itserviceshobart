"use client";

import { useId, useState } from "react";
import Collapse from "@/components/ui/Collapse";
import ImageStack from "@/components/ui/ImageStack";
import type { RoadmapStep } from "@/content/home";
import { cn } from "@/lib/cn";

export default function RoadmapSteps({ steps }: { steps: RoadmapStep[] }) {
  const id = useId();
  const [active, setActive] = useState(0);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <ol className="border-l-2 border-navy max-lg:order-last">
        {steps.map((step, i) => {
          const open = i === active;
          return (
            <li
              key={step.title}
              className={cn(
                "relative py-2.5 pl-6 md:pl-9 lg:py-4",
                open && "before:absolute before:inset-y-3 before:-left-1 before:w-1.5 before:bg-orange",
              )}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`${id}-${i}`}
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex w-full items-baseline gap-4 py-1.5 text-left text-2xl lg:py-0 tracking-tight md:text-3xl",
                    open ? "font-extrabold" : "font-semibold text-navy hover:text-orange-strong",
                  )}
                >
                  <span aria-hidden="true" className="text-base font-normal text-slate">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {step.title}
                </button>
              </h3>
              <Collapse open={open} id={`${id}-${i}`}>
                <p className="max-w-lg pt-4 text-lg leading-relaxed text-slate">{step.description}</p>
              </Collapse>
            </li>
          );
        })}
      </ol>

      <ImageStack
        images={steps.map((step) => step.image)}
        active={active}
        sizes="(min-width: 80rem) 558px, (min-width: 64rem) 50vw, 100vw"
        className="aspect-square rounded-feature rounded-bl-[44%]"
      />
    </div>
  );
}
