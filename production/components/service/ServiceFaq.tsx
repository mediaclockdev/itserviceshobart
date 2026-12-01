import FaqList from "@/components/ui/FaqList";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Faq } from "@/content/types";

export default function ServiceFaq({ faqs }: { faqs: Faq[] }) {
  return (
    <Section tone="muted" curveFrom="light">
      <div className="shell-content">
        <SectionHeading layout="center" title="Frequently Asked Questions" />
        <div className="mx-auto max-w-4xl">
          <FaqList items={faqs} />
        </div>
      </div>
    </Section>
  );
}
