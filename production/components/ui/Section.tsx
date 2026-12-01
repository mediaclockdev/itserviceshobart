import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const tones = {
  light: "bg-white text-ink",
  muted: "bg-cloud text-ink",
  dark: "bg-charcoal text-white",
};

type Tone = keyof typeof tones;

type SectionProps = ComponentProps<"section"> & {
  tone?: Tone;
  /** Curves the top edge. Pass the previous section's tone so it shows behind the corners. */
  curveFrom?: Tone;
};

/** Page section with the shared vertical spacing and background colours. */
export default function Section({ tone = "light", curveFrom, className, ...props }: SectionProps) {
  const section = (
    <section className={cn("section", tones[tone], curveFrom && "section-curve", className)} {...props} />
  );
  return curveFrom ? <div className={tones[curveFrom]}>{section}</div> : section;
}
