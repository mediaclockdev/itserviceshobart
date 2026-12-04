import { useId } from "react";
import type { Faq } from "@/content/types";
import { cn } from "@/lib/cn";

const tones = {
  light: { list: "gap-3 md:gap-4", item: "rounded-card bg-white", summary: "p-5 md:py-6", answer: "px-5 text-slate" }, // on muted sections
  dark: {
    list: "gap-3 md:gap-4",
    item: "rounded-[22px] border border-white/15 bg-white/[.035]",
    summary: "p-5 md:py-6",
    answer: "px-5 text-fog",
  },
  // Numbered rows divided by lines, on light or muted sections. Answers line up with the questions.
  numbered: {
    list: "border-t border-field",
    item: "border-b border-field",
    summary: "py-6 md:py-8",
    answer: "max-w-4xl pl-13 text-slate md:pl-22",
  },
};

type FaqListProps = { items: Faq[]; tone?: keyof typeof tones };

/** Expandable questions, one open at a time, starting with the first. Uses native <details>, so it needs no JavaScript. */
export default function FaqList({ items, tone = "light" }: FaqListProps) {
  // Sharing a name makes the browser close the open question when another opens.
  const name = useId();
  const styles = tones[tone];
  const numbered = tone === "numbered";

  return (
    <div className={cn("flex flex-col", styles.list)}>
      {items.map((item, i) => (
        <details key={item.q} name={name} open={i === 0} className={cn("faq-item group", styles.item)}>
          <summary
            className={cn(
              "flex cursor-pointer list-none items-center gap-4 heading-item md:gap-6 [&::-webkit-details-marker]:hidden",
              styles.summary,
            )}
          >
            {numbered && (
              <span aria-hidden="true" className="w-9 shrink-0 text-slate/50 group-open:text-orange-strong md:w-16 md:text-3xl">
                {String(i + 1).padStart(2, "0")}.
              </span>
            )}
            <span className="flex-1">{item.q}</span>
            <span
              aria-hidden="true"
              className={cn(
                "text-2xl transition duration-400 motion-reduce:transition-none group-open:rotate-45",
                numbered &&
                  "grid size-9 shrink-0 place-items-center rounded-full border border-field leading-none font-normal group-open:border-orange-strong group-open:bg-orange-strong group-open:text-white md:size-10",
              )}
            >
              +
            </span>
          </summary>
          <p className={cn("body-text pb-6", styles.answer)}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
