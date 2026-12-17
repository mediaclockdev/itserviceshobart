import Image from "next/image";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ReviewCarousel from "./ReviewCarousel";

/**
 * `id` must differ between pages, as Next.js can keep several in the DOM.
 * With a `title`, that becomes the heading and the Google rating sits under it.
 */
export default function Reviews({
  id = "client-voices",
  title,
  curveFrom,
}: {
  id?: string;
  title?: string;
  curveFrom?: "light" | "muted" | "dark";
}) {
  const Rating = title ? "p" : "h2";
  return (
    <Section
      id={id}
      tone="muted"
      curveFrom={curveFrom}
      aria-labelledby={`${id}-title`}
    >
      <div className="shell-content">
        <div className="mb-heading flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          {title && (
            <div id={`${id}-title`} className="[&>.mb-heading]:mb-0">
              <SectionHeading title={title} />
            </div>
          )}
          <div className="flex w-fit shrink-0 items-center gap-5 rounded-2xl border border-black/5 bg-white px-6 py-4 shadow-sm">
            <Image
              src="/assets/images/home/reviews/google-logo.png"
              alt="Google"
              width={104}
              height={35}
              className="h-auto w-20"
            />
            <span aria-hidden className="h-10 w-px bg-black/10" />
            <div>
              <Rating
                id={title ? undefined : `${id}-title`}
                className="flex items-center gap-2 text-lg font-extrabold uppercase tracking-tight"
              >
                Excellent
                <span role="img" aria-label="5 out of 5 stars" className="text-xl leading-none text-star">
                  ★★★★★
                </span>
              </Rating>
              <p className="text-sm text-black/60">
                Based on <strong className="text-black/80">client reviews</strong>
              </p>
            </div>
          </div>
        </div>

        <ReviewCarousel />
      </div>
    </Section>
  );
}
