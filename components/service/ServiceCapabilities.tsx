import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";

export default function ServiceCapabilities({ items, curveFrom = "light", ...intro }: ServicePageContent["capabilities"] & { curveFrom?: "light" | "muted" | "dark" }) {
  return (
    <Section tone="dark" curveFrom={curveFrom}>
      <div className="shell-content">
        <SectionHeading {...intro} />
        <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              className="rounded-card border border-white/15 bg-white/5 p-6 transition-colors hover:border-orange md:p-8"
            >
              <p aria-hidden="true" className="text-lg font-bold text-orange">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="heading-item mt-4">{item.title}</h3>
              <p className="body-text mt-2 text-fog">{item.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
