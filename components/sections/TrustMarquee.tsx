import Section from "@/components/ui/Section";

/**
 * Trust points scrolling sideways in a loop.
 * The list is drawn twice, so sliding by half its width loops without a jump. Hovering pauses it; with reduced motion it wraps instead.
 */
export default function TrustMarquee({ items }: { items: string[] }) {
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center">
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap text-sm font-semibold tracking-wide text-slate uppercase md:text-base">
          <span aria-hidden="true" className="mx-5 size-1.5 rounded-full bg-orange md:mx-8" />
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <Section aria-label="Why trust us" className="overflow-hidden py-3! md:py-4!">
      {/* Kept with the component, so the animation doesn't depend on globals.css. React adds it to the page head once. */}
      <style href="trust-marquee" precedence="default">{"@keyframes marquee { to { transform: translateX(-50%); } }"}</style>
      <div className="group flex [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:[mask-image:none]">
        <div className="flex animate-[marquee_25s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:justify-center">
          {row()}
          <div className="motion-reduce:hidden">{row(true)}</div>
        </div>
      </div>
    </Section>
  );
}
