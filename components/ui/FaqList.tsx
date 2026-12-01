import { useId } from "react";
import type { Faq } from "@/content/types";
import { cn } from "@/lib/cn";

const tones = {
  light: { item: "rounded-card bg-white", answer: "text-slate" }, // on muted sections
  dark: { item: "rounded-[22px] border border-white/15 bg-white/[.035]", answer: "text-fog" },
};

type FaqListProps = { items: Faq[]; tone?: keyof typeof tones };

/** Expandable questions, one open at a time, starting with the first. Uses native <details>, so it needs no JavaScript. */
export default function FaqList({ items, tone = "light" }: FaqListProps) {
  // Sharing a name makes the browser close the open question when another opens.
  const name = useId();

  return (
    <div className="flex flex-col gap-3 md:gap-4">
      {items.map((item, i) => (
        <details key={item.q} name={name} open={i === 0} className={cn("faq-item group", tones[tone].item)}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 heading-item p-5 md:gap-6 md:py-6 [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden="true" className="text-2xl transition-transform duration-400 motion-reduce:transition-none group-open:rotate-45">+</span>
          </summary>
          <p className={cn("body-text px-5 pb-6", tones[tone].answer)}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
