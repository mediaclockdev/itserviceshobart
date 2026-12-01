"use client";

import Image from "next/image";
import { useId, useState } from "react";
import Collapse from "@/components/ui/Collapse";
import type { Audience } from "@/content/home";
import { cn } from "@/lib/cn";

export default function AudienceList({ audiences }: { audiences: Audience[] }) {
  const id = useId();
  const [active, setActive] = useState(0);

  return (
    <ul className="border-t border-line">
      {audiences.map(({ title, tagline, image }, i) => {
        const open = i === active;
        return (
          <li
            key={title}
            className="grid grid-cols-[3.5rem_1fr] items-center border-b border-line py-5 lg:grid-cols-[8rem_22.5rem_1fr] lg:gap-x-12 lg:py-8"
          >
            <span
              aria-hidden="true"
              className={cn("text-2xl lg:text-[43px] lg:leading-none", open ? "text-orange" : "text-slate/50")}
            >
              {String(i + 1).padStart(2, "0")}.
            </span>

            <div className="lg:order-last">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`${id}-${i}`}
                  onClick={() => setActive(i)}
                  className={cn("heading-card w-full py-2 text-left lg:py-0", !open && "hover:text-orange-strong")}
                >
                  {title}
                </button>
              </h3>
              <Collapse open={open} id={`${id}-${i}`}>
                <p className="pt-3 text-xl text-slate">{tagline}</p>
              </Collapse>
            </div>

            <Collapse open={open} className="max-lg:col-start-2">
              <div className="relative aspect-4/3 overflow-hidden rounded-card bg-linear-to-br from-navy via-deep-blue to-orange max-lg:mt-5">
                {image && (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 64rem) 360px, 100vw"
                    className="object-cover"
                  />
                )}
              </div>
            </Collapse>
          </li>
        );
      })}
    </ul>
  );
}
