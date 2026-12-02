import FaqList from "@/components/ui/FaqList";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { aboutFaqs } from "@/content/about";

export default function AboutFaq() {
  return (
    <Section id="about-faq" tone="muted" curveFrom="light">
      <div className="shell-content">
        <SectionHeading
          layout="split"
          title="Frequently asked questions"
          description="Clear answers about working with a local Hobart technology team."
        />
        <FaqList items={aboutFaqs} tone="numbered" />
      </div>
    </Section>
  );
}
