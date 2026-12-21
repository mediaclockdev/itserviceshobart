"use client";

import { useState } from "react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import ProjectGrid from "./ProjectGrid";

const filters = [
  ["All Projects", ""],
  ["Mobile Apps", "Mobile"],
  ["Websites", "Website"],
] as const;

/** Project grid with All / Mobile / Website filter pills, for light sections. */
export default function FilteredProjects({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("");
  const shown = projects.filter((p) => p.category.startsWith(active));
  return (
    <>
      <div className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {filters.map(([label, value]) => (
            <button
              key={label}
              type="button"
              aria-pressed={active === value}
              onClick={() => setActive(value)}
              className={cn(
                "rounded-full border px-5 py-2.5 text-xs font-extrabold tracking-[.14em] uppercase transition-colors",
                active === value ? "border-orange bg-orange text-white" : "border-navy/30 hover:border-orange hover:text-orange",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-sm text-slate" aria-live="polite">Showing {String(shown.length).padStart(2, "0")} projects</p>
      </div>
      {/* key remounts the grid so the reveal animation replays on filter change. */}
      <ProjectGrid key={active} projects={shown} light />
    </>
  );
}
