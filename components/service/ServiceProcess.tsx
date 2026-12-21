import StackedCards from "@/components/sections/StackedCards";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";

export default function ServiceProcess({ steps, curveFrom = "dark", ...intro }: ServicePageContent["process"] & { curveFrom?: "light" | "muted" | "dark" }) {
  return (
    <Section tone="muted" curveFrom={curveFrom}>
      <div className="shell-content">
        <SectionHeading {...intro} />

        <StackedCards items={steps} />
      </div>
    </Section>
  );
}
