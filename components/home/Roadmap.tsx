import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { roadmap } from "@/content/home";
import RoadmapSteps from "./RoadmapSteps";

export default function Roadmap({ dark = false }: { dark?: boolean }) {
  return (
    <Section id="delivery-framework" tone={dark ? "dark" : "muted"}>
      <div className="shell-content">
        <SectionHeading
          layout="center"
          eyebrow="How We Deliver"
          title="From Idea to Ongoing Support"
          description="A clear roadmap covering planning, design, development, testing, launch and ongoing support."
        />
        <RoadmapSteps steps={roadmap} dark={dark} />
      </div>
    </Section>
  );
}
