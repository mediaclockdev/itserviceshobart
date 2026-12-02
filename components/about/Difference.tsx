import StatCards from "@/components/sections/StatCards";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Difference() {
  return (
    // Overlaps the hero so its video, not a flat colour, shows behind the corners.
    <Section id="about-difference" className="section-curve relative -mt-(--section-radius)">
      <div className="shell-content">
        <SectionHeading
          layout="split"
          title="What makes us different"
          description="Discover what sets IT Services Hobart apart through local understanding, practical innovation and a commitment to dependable results."
        />
        <StatCards />
      </div>
    </Section>
  );
}
