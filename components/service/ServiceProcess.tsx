import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";

/** Numbered steps. On tablets and desktops, each card sticks near the top and the next one slides over it. */
export default function ServiceProcess({ steps, ...intro }: ServicePageContent["process"]) {
  return (
    <Section tone="muted" curveFrom="light">
      <div className="shell-content">
        <SectionHeading {...intro} />

        <ol className="flex flex-col gap-5 md:gap-10">
          {steps.map((step, i) => (
            <li
              key={step.title}
              // Each card stops 12px lower, so the edges of the earlier ones stay visible.
              style={{ top: 32 + i * 12 }}
              className="grid overflow-hidden rounded-card border border-line bg-white md:grid-cols-[3fr_2fr] md:tall:sticky"
            >
              <Reveal className="p-5 sm:p-8 md:py-12 lg:p-14">
                <div className="flex items-center gap-4 md:block">
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-full border border-line font-bold text-orange-strong md:size-16 md:text-xl"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="heading-item md:mt-6">{step.title}</h3>
                </div>
                <p className="body-text mt-3 max-w-lg text-slate md:mt-4">{step.description}</p>
              </Reveal>
              <Reveal className="relative max-md:order-first max-md:aspect-2/1">
                <Image
                  src={step.image.src}
                  alt={step.image.alt}
                  fill
                  sizes="(min-width: 80rem) 472px, (min-width: 48rem) 40vw, 100vw"
                  className="object-cover"
                />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
