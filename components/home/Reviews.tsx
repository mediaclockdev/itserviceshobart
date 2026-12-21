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
  googleBadges,
}: {
  id?: string;
  title?: string;
  curveFrom?: "light" | "muted" | "dark";
  /** Google logo and "Posted on Google" tick on each card. */
  googleBadges?: boolean;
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
          <div className="flex w-fit max-w-full shrink-0 items-center gap-3 rounded-2xl border border-black/5 bg-white px-4 py-3 shadow-sm sm:gap-5 sm:px-6 sm:py-4">
            <Image
              src="/assets/images/home/reviews/google-logo.png"
              alt="Google"
              width={104}
              height={35}
              className="h-auto w-16 shrink-0 sm:w-20"
            />
            <span aria-hidden className="h-10 w-px shrink-0 bg-black/10" />
            <div>
              <Rating
                id={title ? undefined : `${id}-title`}
                className="flex flex-wrap items-center gap-x-2 text-base font-extrabold uppercase tracking-tight sm:text-lg"
              >
                Excellent
                <span role="img" aria-label="5 out of 5 stars" className="text-base leading-none text-star sm:text-xl">
                  ★★★★★
                </span>
              </Rating>
              <p className="text-xs text-black/60 sm:text-sm">
                Based on <strong className="text-black/80">client reviews</strong>
              </p>
            </div>
          </div>
        </div>

        <ReviewCarousel googleBadges={googleBadges} />
      </div>
    </Section>
  );
}
