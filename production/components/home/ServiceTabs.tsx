"use client";

import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import ImageStack from "@/components/ui/ImageStack";
import type { Service } from "@/content/services";
import { cn } from "@/lib/cn";

export default function ServiceTabs({ services }: { services: Service[] }) {
  const id = useId();
  const [active, setActive] = useState(0);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = services.length - 1;
    const targets: Record<string, number> = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;

    event.preventDefault();
    setActive(next);
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[next].focus();
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div>
        <p aria-hidden="true" className="text-8xl leading-none text-silver lg:text-9xl">
          {String(active + 1).padStart(2, "0")}
        </p>

        <div
          role="tablist"
          aria-label="Services"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="mt-8 flex flex-col"
        >
          {services.map((service, i) => {
            const selected = i === active;
            return (
              <button
                key={service.title}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${id}-panel-${i}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  "flex min-h-11 items-center gap-4 py-1.5 text-left lg:min-h-0 tracking-tight before:h-0.5 before:shrink-0 before:bg-current",
                  selected
                    ? "text-2xl font-bold before:w-9"
                    : "text-lg text-slate before:mr-3 before:w-6 hover:text-orange-strong",
                )}
              >
                {service.title}
              </button>
            );
          })}
        </div>

        {/* Panels share one grid cell, so the height stays the same when switching. */}
        <div className="mt-9 grid">
          {services.map((service, i) => (
            <div
              key={service.title}
              role="tabpanel"
              id={`${id}-panel-${i}`}
              aria-labelledby={`${id}-tab-${i}`}
              className={cn("col-start-1 row-start-1", i !== active && "invisible")}
            >
              <h3 className="heading-card">{service.title}</h3>
              <p className="mt-3 max-w-md text-lg text-slate">{service.description}</p>
              {service.href && (
                <Link href={service.href} className="tap-link mt-3 gap-1.5 font-extrabold hover:text-orange-strong">
                  Explore {service.title} <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

      <ImageStack
        images={services.map((service) => service.image)}
        active={active}
        sizes="(min-width: 80rem) 670px, (min-width: 64rem) 55vw, 100vw"
        className="aspect-square rounded-feature sm:aspect-4/3 lg:aspect-auto lg:min-h-[600px]"
      />
    </div>
  );
}
