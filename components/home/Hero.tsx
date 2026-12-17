import ClientLogos from "@/components/sections/ClientLogos";
import RotatingWord from "@/components/home/RotatingWord";
import HeroVideo from "@/components/sections/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * Starts behind the header. By default it leaves room at the bottom for the Experience banner;
 * with `logos` it is shorter and ends with the client logo strip instead (used on /dummyhomepage).
 */
export default function Hero({ logos = false }: { logos?: boolean }) {
  return (
    <section className={cn("relative -mt-header overflow-hidden bg-charcoal text-white", logos ? "pb-6 md:pb-8" : "pb-overlap")}>
      <HeroVideo src="/assets/videos/home-hero.mp4" overlay={false} />

      <div className={cn(
          "shell relative flex flex-col items-center justify-center gap-8 pt-header text-center",
          logos ? "min-h-[480px] pb-4 md:min-h-[500px] md:gap-12" : "min-h-[560px] pb-10 md:min-h-[588px] md:gap-20",
        )}>
        <div>
          <h1 className="heading-hero text-balance">
            We Build the <RotatingWord words={["Software", "Application", "Website"]} /> <br className="max-md:hidden" />
            Your Business Actually Needs
          </h1>
          <p className={cn("mt-4 text-base font-medium md:text-lg text-white/90", !logos && "max-md:hidden")}>Websites, software and mobile apps that help businesses grow.</p>
        </div>
        <div className="flex w-full flex-col max-sm:items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <ButtonLink href="/contact-us" variant="ghost" className="max-sm:w-3/5">LET’S TALK</ButtonLink>
          <ButtonLink href="#home-enquiry" variant="ghost" className="max-sm:w-3/4 max-sm:px-4 max-sm:whitespace-nowrap">BOOK FREE CONSULTATION</ButtonLink>
        </div>
      </div>

      {logos && (
        <div className="relative">
          <ClientLogos />
        </div>
      )}
    </section>
  );
}
