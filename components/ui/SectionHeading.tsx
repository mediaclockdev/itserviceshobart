import { RevealWords, ScrollWords } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const eyebrowStyles = {
  text: "",
  line: "flex items-center gap-3.5 text-white before:h-0.5 before:w-8 before:bg-orange",
  /** Line style with orange text, for light sections. */
  "line-orange": "flex items-center gap-3.5 text-orange before:h-0.5 before:w-8 before:bg-orange",
  pill: "w-fit rounded-full bg-orange-strong px-5 py-2 text-white",
};

const layouts = {
  start: "",
  center: "mx-auto flex max-w-[980px] flex-col items-center text-center",
  split: "grid items-start gap-6 md:grid-cols-2 md:gap-16",
};

type SectionHeadingProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  eyebrowStyle?: keyof typeof eyebrowStyles;
  layout?: keyof typeof layouts;
};

/** Section title with an optional eyebrow and intro, plus the standard gap below. */
export default function SectionHeading({
  title,
  description,
  eyebrow,
  eyebrowStyle = "text",
  layout: requestedLayout = "start",
}: SectionHeadingProps) {
  const label = eyebrow && <p className={cn("eyebrow", eyebrowStyles[eyebrowStyle])}>{eyebrow}</p>;
  // Headings are always left-aligned; with a description, title-left / description-right.
  const layout = description ? "split" : requestedLayout === "center" ? "start" : requestedLayout;
  const split = layout === "split";

  return (
    <div className="mb-heading">
      {/* In the split layout, the eyebrow sits above both columns, so the title and description line up. */}
      {split && label}
      <div className={layouts[layout]}>
        {!split && label}
        <h2 className="heading-xl text-balance"><RevealWords text={title} /></h2>
        {description && <p className={cn("lead text-pretty", !split && "mt-5")}><ScrollWords text={description} /></p>}
      </div>
    </div>
  );
}
