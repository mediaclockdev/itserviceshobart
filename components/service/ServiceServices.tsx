import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";

/** Outline icon paths on a 24px grid. */
const icons = {
  rocket: "M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1ZM12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2ZM9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5",
  refresh: "M21 12a9 9 0 0 1-15.5 6.2L3 16m0 5v-5h5M3 12a9 9 0 0 1 15.5-6.2L21 8m0-5v5h-5",
  plug: "M12 22v-5M9 8V2m6 6V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z",
  bolt: "M13 2 3 14h9l-1 8 10-12h-9l1-8Z",
  upload: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3",
};

/** A built-in icon, or the path of an icon file in `public`. */
export type ServiceIconName = keyof typeof icons | `/${string}`;

/** Numbered service cards with an icon and short tags, on a grey background. */
export default function ServiceServices({ id, items, ...intro }: ServicePageContent["services"] & { id?: string }) {
  return (
    <Section id={id} tone="muted" curveFrom="light">
      <div className="shell-content">
        <SectionHeading layout="split" {...intro} />
        <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {items.map((item) => (
            <Reveal as="li" key={item.title} className="flex">
              <TiltCard className="flex w-full flex-col rounded-feature border-2 border-orange/15 bg-white p-6 shadow-card hover:border-orange/50 md:p-8">
              <div>
                <span data-depth className="grid size-16 place-items-center rounded-card bg-orange/12 text-orange-strong">
                  {item.icon.startsWith("/") ? (
                    <Image src={item.icon} alt="" width={36} height={36} />
                  ) : (
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-7">
                      <path d={icons[item.icon as keyof typeof icons]} />
                    </svg>
                  )}
                </span>
              </div>
              <h3 className="heading-item mt-6">{item.title}</h3>
              <p className="body-text mt-3 mb-6 text-slate">{item.description}</p>
              <ul aria-label="Covers" className="mt-auto flex flex-wrap gap-2 border-t-2 border-dashed border-line pt-5">
                {item.tags.map((tag) => (
                  <li key={tag} className="rounded-full bg-cloud px-3 py-1 text-sm font-semibold text-slate">{tag}</li>
                ))}
              </ul>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
