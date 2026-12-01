import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { audiences } from "@/content/home";
import AudienceList from "./AudienceList";

export default function Audience() {
  return (
    <Section id="who-we-help" curveFrom="muted">
      <div className="shell-content">
        <SectionHeading
          layout="split"
          title="Built for Hobart Businesses"
          description="From first idea to growing team, we help Hobart businesses succeed."
        />
        <AudienceList audiences={audiences} />
      </div>
    </Section>
  );
}
