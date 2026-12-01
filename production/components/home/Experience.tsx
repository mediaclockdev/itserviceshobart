import Image from "next/image";
import Section from "@/components/ui/Section";
import { stats } from "@/content/home";

export default function Experience() {
  return (
    // flow-root keeps the banner's negative margin from moving the whole section up.
    <Section className="relative z-10 flow-root pt-0">
      <div className="shell-content -mt-overlap mb-heading grid gap-5 rounded-feature bg-white p-7 shadow-feature md:p-14 lg:grid-cols-2 lg:items-center xl:grid-cols-[2fr_3fr] lg:gap-16">
        <h2 className="heading-lg text-balance">Experience You Can Trust</h2>
        <p className="text-lg leading-snug md:text-2xl">
          With 8+ years of IT industry experience, we deliver expert website design, mobile app development and
          digital marketing solutions for Hobart businesses.
        </p>
      </div>

      <div className="shell-content grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </Section>
  );
}

function StatCard({ label, value, image }: (typeof stats)[number]) {
  return (
    <article className="flex flex-col overflow-hidden rounded-card border border-b-[6px] border-line border-b-orange bg-white shadow-card">
      <Image
        src={image.src}
        alt={image.alt}
        width={478}
        height={267}
        sizes="(min-width: 64rem) 280px, (min-width: 40rem) 50vw, 100vw"
        className="aspect-video w-full object-cover"
      />
      <div className="flex flex-1 flex-col px-6 pt-3 pb-5">
        <h3 className="flex min-h-12 items-center text-xl leading-tight font-extrabold tracking-tight">{label}</h3>
        <span aria-hidden="true" className="mt-3 mb-4 h-[5px] w-12 rounded-full bg-orange" />
        <p className="text-5xl font-extrabold tracking-tighter xl:text-6xl">{value}</p>
      </div>
    </article>
  );
}
