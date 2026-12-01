import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import type { Project } from "@/content/projects";

/** Staggered two-column project cards, for dark sections. */
export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    // Even cards sit 160px lower. The bottom padding makes room for them.
    <div className="grid gap-10 md:grid-cols-2 md:gap-x-16 md:gap-y-14 md:pb-40 lg:gap-x-24">
      {projects.map((project, i) => (
        <ProjectCard key={project.title} number={i + 1} {...project} />
      ))}
    </div>
  );
}

function ProjectCard({ number, category, title, description, image }: Project & { number: number }) {
  return (
    <Reveal as="article" className="relative md:even:top-40">
      <div className="relative aspect-5/6 overflow-hidden rounded-card bg-navy">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 80rem) 542px, (min-width: 48rem) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <p className="mt-5 mb-3 text-sm font-extrabold tracking-[.14em] text-orange uppercase">
        {String(number).padStart(2, "0")} · {category}
      </p>
      <h3 className="heading-item">{title}</h3>
      <p className="body-text mt-2 text-fog">{description}</p>
    </Reveal>
  );
}
