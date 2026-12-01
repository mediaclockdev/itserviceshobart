import type { Faq } from "@/content/types";
import { cn } from "@/lib/cn";

const tones = {
  light: { item: "rounded-card bg-white", answer: "text-slate" }, // on muted sections
  dark: { item: "rounded-[22px] border border-white/15 bg-white/[.035]", answer: "text-fog" },
};

type FaqListProps = { items: Faq[]; tone?: keyof typeof tones };

/** Expandable questions, with the first one open. Uses native <details>, so it needs no JavaScript. */
export default function FaqList({ items, tone = "light" }: FaqListProps) {
  return (
    <div className="flex flex-col gap-3 md:gap-4">
      {items.map((item, i) => (
        <details key={item.q} open={i === 0} className={cn("group", tones[tone].item)}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-[17px] leading-snug font-semibold md:gap-6 md:py-6 md:text-lg [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className={cn("px-5 pb-6 leading-relaxed", tones[tone].answer)}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
