import StatCards from "@/components/sections/StatCards";
import Section from "@/components/ui/Section";
import { cn } from "@/lib/cn";

/** By default the banner overlaps the hero above it; pass `overlap={false}` when the hero ends with the logo strip. */
export default function Experience({ overlap = true }: { overlap?: boolean }) {
  return (
    // flow-root keeps the banner's negative margin from moving the whole section up.
    <Section className={cn("relative z-10", overlap && "flow-root pt-0")}>
      <div className={cn("shell-content mb-heading grid gap-5 rounded-feature bg-white p-7 shadow-feature md:p-14 lg:grid-cols-2 lg:items-center xl:grid-cols-[2fr_3fr] lg:gap-16", overlap && "-mt-overlap")}>
        <h2 className="heading-lg text-balance">Experience You Can Trust</h2>
        <p className="text-lg leading-snug md:text-2xl">
          With 8+ years of IT industry experience, we deliver expert website design, mobile app development and
          digital marketing solutions for Hobart businesses.
        </p>
      </div>

      <div className="shell-content">
        <StatCards />
      </div>
    </Section>
  );
}
