import ProjectGrid from "@/components/sections/ProjectGrid";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Project } from "@/content/projects";
import type { ServicePageContent } from "@/content/service-pages/types";

type ServiceProjectsProps = ServicePageContent["projects"] & { projects: Project[]; curveFrom?: "light" | "muted" | "dark" };

export default function ServiceProjects({ projects, curveFrom = "muted", ...intro }: ServiceProjectsProps) {
  return (
    <Section tone="dark" curveFrom={curveFrom}>
      <div className="shell-content">
        <SectionHeading {...intro} />
        <ProjectGrid projects={projects} showCategory={false} />
      </div>
    </Section>
  );
}
