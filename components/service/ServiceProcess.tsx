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
              // Each card stops 24px lower, so the edges of the earlier ones stay visible.
              style={{ top: 32 + i * 24 }}
              className="grid overflow-hidden rounded-card border border-line bg-white shadow-[0_2px_24px_rgb(10_26_37/.14)] md:grid-cols-[3fr_2fr] md:tall:sticky"
            >
              <Reveal className="p-5 sm:p-8 lg:px-12">
                <div className="flex items-center gap-4 md:block">
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-field text-xl font-bold text-orange-strong md:size-20 md:text-3xl"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="heading-item text-2xl/tight md:mt-4 md:text-[32px] lg:text-4xl/tight">{step.title}</h3>
                </div>
                <p className="body-text mt-3 max-w-xl text-xl/relaxed text-slate md:text-[22px]/relaxed lg:text-[26px]/normal">{step.description}</p>
              </Reveal>
              <Reveal className="relative max-md:order-first max-md:aspect-5/2">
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
