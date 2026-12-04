import Reveal from "@/components/ui/Reveal";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import ProjectMedia from "./ProjectMedia";

type ProjectGridProps = {
  projects: Project[];
  /** Turn off when every project is the same type. The number then moves into the title. */
  showCategory?: boolean;
};

/** Staggered two-column project cards, for dark sections. */
export default function ProjectGrid({ projects, showCategory = true }: ProjectGridProps) {
  return (
    // Even cards sit 160px lower. When the last card is one of them, the bottom padding makes room for it.
    <div className={cn("grid gap-10 md:grid-cols-2 md:gap-x-16 md:gap-y-14 lg:gap-x-24", projects.length % 2 === 0 && "md:pb-40")}>
      {projects.map((project, i) => (
        <ProjectCard key={project.title} number={String(i + 1).padStart(2, "0")} showCategory={showCategory} {...project} />
      ))}
    </div>
  );
}

type ProjectCardProps = Project & { number: string; showCategory: boolean };

function ProjectCard({ number, showCategory, category, title, description, image, video }: ProjectCardProps) {
  return (
    <Reveal as="article" className="relative md:even:top-40">
      <ProjectMedia image={image} video={video} />
      {showCategory && (
        <p className="mt-5 -mb-2 text-sm font-extrabold tracking-[.14em] text-orange uppercase">
          {number} · {category}
        </p>
      )}
      <h3 className="heading-item mt-5">
        {!showCategory && <span className="text-orange">{number} · </span>}
        {title}
      </h3>
      <p className="body-text mt-2 text-fog">{description}</p>
    </Reveal>
  );
}
