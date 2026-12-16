import HeroVideo from "@/components/sections/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";

/** Starts behind the header and leaves room at the bottom for the Experience banner. */
export default function Hero() {
  return (
    <section className="relative -mt-header overflow-hidden bg-charcoal pb-overlap text-white">
      <HeroVideo src="/assets/videos/home-hero.mp4" overlay={false} />

      <div className="shell relative flex min-h-[560px] md:min-h-[588px] flex-col items-center justify-center gap-8 pt-header pb-10 text-center md:gap-20">
        <div>
          <h1 className="heading-hero text-balance">
            We Build the Software <br className="max-md:hidden" />
            Your Business Actually Needs.
          </h1>
          <p className="mt-4 text-base font-medium md:text-lg text-white/90">Websites, software and mobile apps that help businesses grow.</p>
        </div>
        <div className="flex w-full flex-col justify-center gap-3 sm:flex-row sm:gap-4">
          <ButtonLink href="/contact-us" variant="ghost">LET’S TALK</ButtonLink>
          <ButtonLink href="#home-enquiry" variant="ghost">BOOK FREE CONSULTATION</ButtonLink>
        </div>
      </div>
    </section>
  );
}
