import ProjectGrid from "@/components/sections/ProjectGrid";
import { ButtonLink } from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";

export default function FeaturedProjects() {
  return (
    <Section id="featured-projects" tone="dark" curveFrom="light">
      <div className="shell-content">
        <SectionHeading eyebrow="Our Recent Work" eyebrowStyle="line" title="Featured Projects" />

        <ProjectGrid projects={projects.slice(0, 4)} />

        <div className="mt-heading text-center">
          {/* TODO: link to the projects page when it exists. */}
          <ButtonLink href="#featured-projects" variant="ghost">SEE MORE PROJECTS</ButtonLink>
        </div>
      </div>
    </Section>
  );
}
