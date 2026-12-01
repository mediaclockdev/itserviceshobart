import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CollapseProps = { open: boolean; id?: string; className?: string; children: ReactNode };

/** Shows or hides content by height. Closed content can't be focused or read by screen readers. */
export default function Collapse({ open, id, className, children }: CollapseProps) {
  return (
    <div id={id} inert={!open} className={cn("grid", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]", className)}>
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}
