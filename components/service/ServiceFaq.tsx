import FaqList from "@/components/ui/FaqList";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Faq } from "@/content/types";

export default function ServiceFaq({ faqs }: { faqs: Faq[] }) {
  return (
    <Section tone="muted" curveFrom="dark">
      <div className="shell-content">
        <SectionHeading
          layout="split"
          title="Frequently asked questions"
          description="Clear answers about working with a local Hobart technology team."
        />
        <FaqList items={faqs} tone="numbered" />
      </div>
    </Section>
  );
}
