import ProjectGrid from "@/components/sections/ProjectGrid";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Project } from "@/content/projects";
import type { ServicePageContent } from "@/content/service-pages/types";

type ServiceProjectsProps = ServicePageContent["projects"] & { projects: Project[] };

export default function ServiceProjects({ projects, ...intro }: ServiceProjectsProps) {
  return (
    <Section tone="dark" curveFrom="light">
      <div className="shell-content">
        <SectionHeading {...intro} />
        <ProjectGrid projects={projects} showCategory={false} />
      </div>
    </Section>
  );
}
