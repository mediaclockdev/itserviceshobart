import { ButtonLink } from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { capabilities } from "@/content/about";
import CapabilityStage from "./CapabilityStage";

export default function Capabilities() {
  return (
    // From lg, --frame is the image height on the stage and --inset is the space above and below it.
    // That space counts towards the usual gaps around the stage.
    <Section
      id="about-capabilities"
      curveFrom="muted"
      className="[--frame:min(42rem,90svh)] [--inset:calc((100svh-var(--frame))/2)]"
    >
      <div className="shell-content stage:lg:-mb-[min(var(--heading-space),var(--inset))]">
        <SectionHeading title="Capabilities" />
      </div>
      <CapabilityStage items={capabilities} />
      <div className="relative mt-heading text-center stage:lg:mt-[calc(var(--heading-space)-var(--inset))]">
        <ButtonLink href="/#services" variant="outline">ALL SERVICES</ButtonLink>
      </div>
    </Section>
  );
}
