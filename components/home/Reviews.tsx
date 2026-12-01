import Image from "next/image";
import Section from "@/components/ui/Section";
import { reviews } from "@/content/home";

export default function Reviews() {
  return (
    <Section id="client-voices" tone="muted" aria-labelledby="reviews-title">
      <div className="shell-content">
        <div className="mb-heading flex flex-col items-center gap-2 text-center">
          <h2 id="reviews-title" className="text-3xl font-extrabold tracking-tight uppercase md:text-[40px]">
            Excellent
          </h2>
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
