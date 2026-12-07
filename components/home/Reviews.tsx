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
        {title && (
          <div id={`${id}-title`}>
            <SectionHeading layout="center" title={title} />
          </div>
        )}
        <div className="mb-heading flex flex-col items-center gap-2 text-center">
          <Rating
            id={title ? undefined : `${id}-title`}
            className="text-3xl font-extrabold tracking-tight uppercase md:text-[40px]"
          >
            Excellent
          </Rating>
          <p
            role="img"
            aria-label="5 out of 5 stars"
            className="text-4xl leading-none text-star md:text-[42px]"
          >
            ★★★★★
          </p>
          <p className="text-lg">
            Based on <strong>client reviews</strong>
          </p>
          <Image
            src="/assets/images/home/reviews/google-logo.png"
            alt="Google"
            width={104}
            height={35}
          />
        </div>

        <ReviewCarousel />
      </div>
    </Section>
  );
}
