import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";
import StackIcon from "./StackIcon";

/** The live site's technology cards, with this site's text styles and colours. */
export default function ServiceStack({ groups, curveFrom = "light", ...intro }: ServicePageContent["stack"] & { curveFrom?: "light" | "muted" | "dark" }) {
  return (
    <Section tone="dark" curveFrom={curveFrom}>
      <div className="shell-content">
        <SectionHeading layout="center" {...intro} />

        <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
          {groups.map((group) => (
            <Reveal
              key={group.title}
              className="rounded-card border border-white/15 bg-white/5 p-3.5 md:p-6 transition-colors hover:border-orange"
            >
              <StackIcon name={group.icon} />
              <h3 className="heading-item mt-4 mb-2">{group.title}</h3>
              <p className="text-base leading-relaxed text-fog md:text-xl">{group.tools.join(", ")}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
