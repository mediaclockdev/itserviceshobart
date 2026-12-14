import FaqList from "@/components/ui/FaqList";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Faq } from "@/content/types";

export default function ServiceFaq({
  faqs,
  curveFrom = "dark",
  title = "Frequently asked questions",
  description = "Clear answers about working with a local Hobart technology team.",
}: {
  description?: string;
  faqs: Faq[];
  curveFrom?: "light" | "muted" | "dark";
  title?: string;
}) {
  return (
    <Section tone="muted" curveFrom={curveFrom}>
      <div className="shell-content">
        <SectionHeading
          layout="split"
          title={title}
          description={description}
        />
        <FaqList items={faqs} tone="numbered" />
      </div>
    </Section>
  );
}
