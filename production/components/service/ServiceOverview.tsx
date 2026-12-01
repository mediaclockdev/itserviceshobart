import Image from "next/image";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";

export default function ServiceOverview({ image, reasons, ...intro }: ServicePageContent["overview"]) {
  return (
    <Section curveFrom="dark">
      <div className="shell-content">
        <SectionHeading layout="split" {...intro} />

        <div className="relative aspect-4/3 overflow-hidden rounded-feature md:aspect-video">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 80rem) 1180px, 100vw"
            className="object-cover"
          />
        </div>

        <ul className="mt-heading grid gap-7 md:grid-cols-3 md:gap-8 lg:gap-12">
          {reasons.map((reason) => (
            <li key={reason.title} className="border-t-2 border-orange pt-5 md:pt-6">
              <h3 className="text-xl font-bold tracking-tight md:text-2xl">{reason.title}</h3>
              <p className="mt-2 leading-relaxed text-slate md:mt-3 md:text-lg">{reason.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
