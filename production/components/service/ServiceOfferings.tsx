import type { ComponentProps } from "react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";
import OfferingCards from "./OfferingCards";

type ServiceOfferingsProps = ServicePageContent["offerings"] &
  Pick<ComponentProps<typeof Section>, "curveFrom"> & { id: string };

export default function ServiceOfferings({ id, curveFrom, items, ...intro }: ServiceOfferingsProps) {
  return (
    <Section id={id} curveFrom={curveFrom}>
      <div className="shell-content">
        <SectionHeading layout="split" {...intro} />
        <OfferingCards id={id} label={intro.title} items={items} />
      </div>
    </Section>
  );
}
