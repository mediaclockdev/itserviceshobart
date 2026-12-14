import Reveal from "@/components/ui/Reveal";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import ProjectMedia from "./ProjectMedia";

type ProjectGridProps = {
  projects: Project[];
  /** Turn off when every project is the same type. The number then moves into the title. */
  showCategory?: boolean;
  /** For light sections. */
  light?: boolean;
};

/** Staggered project cards, for dark sections (or light ones with `light`). Two columns, or one row of three when there are exactly three. */
export default function ProjectGrid({ projects, showCategory = true, light = false }: ProjectGridProps) {
  const three = projects.length === 3;
  return (
    <div
      className={cn(
        "grid gap-10",
        three
          ? // The middle card sits 96px lower from lg, and the bottom padding makes room for it.
            "md:grid-cols-2 md:gap-x-10 md:gap-y-14 lg:grid-cols-3 lg:pb-24"
          : // Even cards sit 160px lower. When the last card is one of them, the bottom padding makes room for it.
            cn("md:grid-cols-2 md:gap-x-16 md:gap-y-14 lg:gap-x-24", projects.length % 2 === 0 && "md:pb-40"),
      )}
    >
      {projects.map((project, i) => (
        <ProjectCard
          key={project.title}
          number={String(i + 1).padStart(2, "0")}
          showCategory={showCategory}
          light={light}
          className={three ? "lg:nth-2:top-24" : "md:even:top-40"}
          {...project}
        />
      ))}
    </div>
  );
}

type ProjectCardProps = Project & { number: string; showCategory: boolean; light: boolean; className: string };

function ProjectCard({ number, showCategory, light, className, category, title, description, image, video, caseStudy }: ProjectCardProps) {
  return (
    <Reveal as="article" className={cn("relative", className)}>
      <ProjectMedia image={image} video={video} caseStudy={caseStudy} />
      {showCategory && (
        <p className="mt-5 -mb-2 text-sm font-extrabold tracking-[.14em] text-orange uppercase">
          {number} · {category}
        </p>
      )}
      <h3 className="heading-item mt-5">
        {!showCategory && <span className="text-orange">{number} · </span>}
        {title}
      </h3>
      <p className={cn("body-text mt-2", light ? "text-slate" : "text-fog")}>{description}</p>
    </Reveal>
  );
}
