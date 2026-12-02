import StackedCards from "@/components/sections/StackedCards";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { whyUs } from "@/content/about";

export default function WhyUs() {
  return (
    <Section id="about-why-us" tone="muted" curveFrom="light">
      <div className="shell-content">
        <SectionHeading title="Why IT Services Hobart." />
        <StackedCards items={whyUs} />
      </div>
    </Section>
  );
}
