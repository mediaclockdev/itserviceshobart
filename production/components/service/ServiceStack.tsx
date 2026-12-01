import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicePageContent } from "@/content/service-pages/types";

export default function ServiceStack({ groups, ...intro }: ServicePageContent["stack"]) {
  return (
    <Section curveFrom="muted">
      <div className="shell-content">
        <SectionHeading layout="split" {...intro} />

        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group.title} className="border-t border-field pt-4 sm:pt-5">
              <h3 className="text-lg font-bold tracking-tight sm:text-xl">{group.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                {group.tools.map((tool) => (
                  <li key={tool} className="rounded-full bg-mist px-3 py-1.5 text-[13px] font-semibold sm:px-4 sm:py-2 sm:text-sm">{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
