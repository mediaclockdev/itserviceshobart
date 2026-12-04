import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";
import OfferingCards from "./OfferingCards";

type ServiceOfferingsProps = ServicePageContent["offerings"] & { id: string };

/** First section after the hero. It overlaps the hero so the hero's photo shows behind its corners. */
export default function ServiceOfferings({ id, items, ...intro }: ServiceOfferingsProps) {
  return (
    <Section id={id} className="section-curve relative -mt-(--section-radius)">
      <div className="shell-content">
        <SectionHeading layout="split" {...intro} />
        <OfferingCards id={id} label={intro.title} items={items} />
      </div>
    </Section>
  );
}
