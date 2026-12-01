import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";

export default function ServiceOverview({ image, reasons, ...intro }: ServicePageContent["overview"]) {
  return (
    // Overlaps the hero so its photo, not a flat colour, shows behind the corners.
    <Section className="section-curve relative -mt-(--section-radius)">
      <div className="shell-content">
        <SectionHeading layout="split" {...intro} />

        <Reveal className="relative aspect-4/3 overflow-hidden rounded-feature md:aspect-video">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 80rem) 1180px, 100vw"
            className="object-cover"
          />
        </Reveal>

        <ul className="mt-heading grid gap-7 md:grid-cols-3 md:gap-8 lg:gap-12">
          {reasons.map((reason) => (
            <Reveal as="li" key={reason.title} className="border-t-2 border-orange pt-5 md:pt-6">
              <h3 className="heading-item">{reason.title}</h3>
              <p className="body-text mt-2 text-slate md:mt-3">{reason.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
