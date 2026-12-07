import Image from "next/image";
import { clientLogos } from "@/content/home";

/**
 * Client logos scrolling sideways in a loop, like TrustMarquee.
 * The row is drawn twice, so sliding by half its width loops without a jump. Hovering pauses it; with reduced motion it wraps instead.
 */
export default function ClientLogos() {
  if (!clientLogos.length) return null;

  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-10 pr-10 motion-reduce:flex-wrap motion-reduce:justify-center md:gap-24 md:pr-24">
      {clientLogos.map((logo) => (
        <li key={logo.src} className="relative h-20 w-48 shrink-0 md:h-28 md:w-64">
          <Image src={logo.src} alt={hidden ? "" : logo.alt} fill sizes="256px" className="object-contain" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mt-heading overflow-hidden">
      <h3 className="shell-content heading-label text-fog">Trusted by businesses we have worked with</h3>
      <style href="marquee" precedence="default">{"@keyframes marquee { to { transform: translateX(-50%); } }"}</style>
      <div className="group mt-8 flex [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:[mask-image:none]">
        <div className="flex animate-[marquee_30s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:justify-center">
          {row()}
          <div className="motion-reduce:hidden">{row(true)}</div>
        </div>
      </div>
    </div>
  );
}
