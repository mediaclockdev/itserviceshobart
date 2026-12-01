import { ButtonLink } from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/content/services";
import ServiceTabs from "./ServiceTabs";

export default function Services() {
  return (
    <Section id="services">
      <div className="shell-content">
        <SectionHeading
          layout="split"
          title="Our Services"
          description="Technology that helps Hobart businesses work smarter and grow faster."
        />
        <ServiceTabs services={services} />
        <div className="mt-heading text-center">
          <ButtonLink href="#home-enquiry" variant="outline">BOOK FREE CONSULTATION</ButtonLink>
        </div>
      </div>
    </Section>
  );
}
