import Image from "next/image";
import { cn } from "@/lib/cn";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";

type ServiceOverviewProps = ServicePageContent["overview"] & {
  curveFrom: "muted" | "dark";
};

/** Why choose us: the reasons on the left, a narrow image on the right. */
export default function ServiceOverview({ image, mobileImage, reasons, curveFrom, ...intro }: ServiceOverviewProps) {
  return (
    <Section curveFrom={curveFrom}>
      <div className="shell-content">
        <SectionHeading layout="split" {...intro} />

        <div className="grid gap-8 md:grid-cols-[3fr_2fr] md:items-center md:gap-12 lg:gap-16">
          <Reveal className={cn("relative overflow-hidden rounded-feature md:order-last md:aspect-4/5", mobileImage ? "aspect-video" : "aspect-4/3")}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 80rem) 470px, (min-width: 48rem) 40vw, 100vw"
              className={cn("object-cover", mobileImage && "max-md:hidden")}
            />
            {mobileImage && (
              <Image src={mobileImage.src} alt={mobileImage.alt} fill sizes="100vw" className="object-cover md:hidden" />
            )}
          </Reveal>

          <ul className="flex flex-col gap-7 md:gap-9">
            {reasons.map((reason) => (
              <Reveal as="li" key={reason.title} className="border-t-2 border-orange pt-5 md:pt-6">
                <h3 className="heading-card">{reason.title}</h3>
                <p className="body-text mt-2 text-slate md:mt-3">{reason.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
