import type { ComponentProps } from "react";
import { CheckIcon } from "@/components/ui/icons";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";

type ServiceOfferingsProps = ServicePageContent["offerings"] &
  Pick<ComponentProps<typeof Section>, "curveFrom"> & { id: string };

export default function ServiceOfferings({ id, curveFrom, items, ...intro }: ServiceOfferingsProps) {
  return (
    <Section id={id} curveFrom={curveFrom}>
      <div className="shell-content">
        <SectionHeading layout="split" {...intro} />

        {/* Phones swipe through the cards. Focusable, so the row also scrolls with the arrow keys. */}
        <div
          role="region"
          aria-label={intro.title}
          tabIndex={0}
          className="swipe-row gap-4 md:grid md:gap-6 lg:grid-cols-3"
        >
          {items.map((item) => (
            <article key={item.title} className="flex flex-col rounded-card bg-mist p-6 sm:p-8">
              <h3 className="text-xl font-bold tracking-tight text-balance md:text-2xl">{item.title}</h3>
              {item.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-slate md:mt-4 md:leading-relaxed">{paragraph}</p>
              ))}
              {/* mt-auto lines the lists up along the bottom of the cards. */}
              <ul className="mt-auto flex flex-col gap-2.5 pt-6 font-semibold md:gap-3 md:pt-8">
                {item.points.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <CheckIcon className="size-5 shrink-0 text-orange-strong" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
