import HeroImage from "@/components/sections/HeroImage";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/icons";

/** Starts behind the header and runs under the next section's curved corners. */
export default function AboutHero() {
  return (
    <section className="relative -mt-header overflow-hidden bg-charcoal pt-header pb-(--section-radius) text-white">
      <HeroImage mobileSrc="/assets/images/shared/team/team-hobart-mobile.webp" />

      <div className="shell relative flex min-h-[400px] flex-col items-start justify-center py-10">
        <h1 className="heading-hero">About Us</h1>
          <span aria-hidden className="mt-8 block h-px w-28 bg-linear-to-r from-white/60 to-transparent" />
          <div className="mt-10 flex items-center gap-8">
            <ButtonLink href="/contact-us" variant="ghost">LET’S TALK</ButtonLink>
            <a href="#about-difference" aria-label="Jump to what makes us different" className="block leading-none">
              <ArrowIcon className="size-10 rotate-90" strokeWidth="1.5" />
            </a>
          </div>
      </div>
    </section>
  );
}
