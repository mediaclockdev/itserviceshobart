import AutoAdvance from "@/components/ui/AutoAdvance";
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
  /** Below md, show the cards as a sideways swipe row instead of a list. */
  swipe?: boolean;
};

/** Staggered project cards, for dark sections (or light ones with `light`). Two columns, or one row of three when there are exactly three. */
export default function ProjectGrid({ projects, showCategory = true, light = false, swipe = false }: ProjectGridProps) {
  const three = projects.length === 3;
  return (
    <AutoAdvance
      dotsLabel={swipe ? "Project" : undefined}
      dark={!light}
      className={cn(
        "grid gap-10",
        swipe && "max-md:-mx-4 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:scroll-px-4 max-md:gap-4 max-md:overflow-x-auto max-md:overflow-y-hidden max-md:px-4 max-md:pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        three
          ? // The middle card sits 96px lower from lg, and the bottom padding makes room for it.
            "md:grid-cols-2 md:gap-x-10 md:gap-y-14 lg:grid-cols-3 lg:pb-24"
          : // Even cards sit 80px lower. When the last card is one of them, the bottom padding makes room for it.
            cn("md:grid-cols-2 md:gap-x-16 md:gap-y-14 lg:gap-x-24", projects.length % 2 === 0 && "md:pb-20"),
      )}
    >
      {projects.map((project, i) => (
        <ProjectCard
          key={project.title}
          number={String(i + 1).padStart(2, "0")}
          showCategory={showCategory}
          light={light}
          className={cn(three ? "lg:nth-2:top-24" : "md:even:top-20", swipe && "max-md:w-[85%] max-md:shrink-0 max-md:snap-start")}
          {...project}
        />
      ))}
    </AutoAdvance>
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
