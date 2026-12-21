import { cn } from "@/lib/cn";
import ClientLogos from "@/components/sections/ClientLogos";
import ProjectGrid from "@/components/sections/ProjectGrid";
import { ButtonLink } from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";

/** Ends with the client logo strip unless `logos={false}` (when the hero shows it instead). */
export default function FeaturedProjects({ logos = true }: { logos?: boolean }) {
  return (
    <Section id="featured-projects" tone="dark" curveFrom="light">
      <div className="shell-content">
        <SectionHeading eyebrow="Our Recent Work" eyebrowStyle="line" title="Featured Projects" />

        <ProjectGrid projects={projects.slice(0, 4)} swipe />

        <div className={cn("mt-heading text-center", logos && "mb-heading")}>
          <ButtonLink href="/our-work" variant="ghost">SEE MORE PROJECTS</ButtonLink>
        </div>
      </div>
      {logos && <ClientLogos />}
    </Section>
  );
}
