import HeroVideo from "@/components/sections/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";

/** Starts behind the header and runs under the next section's curved corners. */
export default function AboutHero() {
  return (
    <section className="relative -mt-header overflow-hidden bg-charcoal pt-header pb-(--section-radius) text-white">
      <HeroVideo />

      <div className="shell relative flex min-h-[400px] flex-col items-start justify-center gap-10 py-10 md:flex-row md:items-center md:justify-between md:gap-6">
        <div>
          <h1 className="heading-display">About Us</h1>
          <a
            href="#about-difference"
            aria-label="Jump to what makes us different"
            className="mt-7 block w-fit text-5xl leading-none"
          >
            ↓
          </a>
        </div>
        <ButtonLink href="/contact-us" variant="ghost">LET’S TALK</ButtonLink>
      </div>
    </section>
  );
}
