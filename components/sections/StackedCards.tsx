import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import type { ContentImage } from "@/content/types";

type StackedCardsProps = { items: { title: string; description: string; image: ContentImage }[] };

/** Numbered cards. On portrait phones, and wider screens at least 40rem tall, each card sticks near the top and the next one slides over it. */
export default function StackedCards({ items }: StackedCardsProps) {
  return (
    <ol className="flex flex-col gap-5 md:gap-10">
      {items.map((item, i) => (
        <li
          key={item.title}
          // Each card stops 24px lower, so the edges of the earlier ones stay visible.
          style={{ top: 32 + i * 24 }}
          className="grid overflow-hidden rounded-card border border-line bg-white shadow-[0_2px_24px_rgb(10_26_37/.14)] max-md:sticky md:grid-cols-[3fr_2fr] md:tall:sticky"
        >
          <Reveal className="p-5 sm:p-8 lg:px-12">
            <div className="flex items-center gap-4 md:block">
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-field text-xl font-bold text-orange-strong md:size-20 md:text-3xl"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="heading-item text-2xl/tight md:mt-4 md:text-[32px] lg:text-4xl/tight">{item.title}</h3>
            </div>
            <p className="body-text mt-3 max-w-xl text-xl/relaxed text-slate md:text-[22px]/relaxed lg:text-[26px]/normal">{item.description}</p>
          </Reveal>
          <Reveal className="relative max-md:order-first max-md:aspect-5/2">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(min-width: 80rem) 472px, (min-width: 48rem) 40vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
