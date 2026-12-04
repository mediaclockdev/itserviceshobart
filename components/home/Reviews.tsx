import Image from "next/image";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { reviews } from "@/content/home";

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
    <Section id={id} tone="muted" curveFrom={curveFrom} aria-labelledby={`${id}-title`}>
      <div className="shell-content">
        {title && <div id={`${id}-title`}><SectionHeading layout="center" title={title} /></div>}
        <div className="mb-heading flex flex-col items-center gap-2 text-center">
          <Rating id={title ? undefined : `${id}-title`} className="text-3xl font-extrabold tracking-tight uppercase md:text-[40px]">
            Excellent
          </Rating>
          <p role="img" aria-label="5 out of 5 stars" className="text-4xl leading-none text-star md:text-[42px]">
            ★★★★★
          </p>
          <p className="text-lg">
            Based on <strong>client reviews</strong>
          </p>
          <Image src="/assets/images/home/reviews/google-logo.png" alt="Google" width={104} height={35} />
        </div>

        {/* Centred while there are fewer than three reviews. */}
        <ul className="flex flex-wrap justify-center gap-8">
          {reviews.map((review) => (
            <li key={review.src} className="w-full max-w-[370px] rounded-card bg-white p-6 shadow-card">
              <Image
                src={review.src}
                alt={review.alt}
                width={692}
                height={438}
                sizes="370px"
                className="h-auto w-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
