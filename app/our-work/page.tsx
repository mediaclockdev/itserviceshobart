import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Roadmap from "@/components/home/Roadmap";
import FilteredProjects from "@/components/sections/FilteredProjects";
import ConsultationEnquiry from "@/components/sections/ConsultationEnquiry";
import WorkTogether from "@/components/sections/WorkTogether";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/icons";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { posts } from "@/content/home";
import { projects } from "@/content/projects";
import Reveal from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Work | IT Services Hobart",
  description:
    "Explore apps, websites and software we have designed and built for businesses in Hobart and beyond.",
  path: "/our-work",
});

const dateFormat = new Intl.DateTimeFormat("en-AU", { dateStyle: "long", timeZone: "UTC" });

export default function OurWorkPage() {
  return (
    <>
      <section className="relative -mt-header overflow-hidden bg-black pt-header pb-(--section-radius) text-white">
        {/* Planet: a black circle lit along its top-left rim. */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[30%] left-[55%] aspect-square w-[110vw] max-w-[1400px] rounded-full bg-black md:top-[22%]"
          style={{
            boxShadow:
              "inset 2px 2px 1px -1px rgba(255,255,255,.55), inset 30px 30px 60px -40px rgba(255,255,255,.25), -10px -10px 60px -20px rgba(255,255,255,.12)",
            // Fades the rim out along the arc, away from the light.
            maskImage: "radial-gradient(circle at 25% 25%, #000 0%, #000 8%, transparent 40%)",
          }}
        />
        <div className="shell relative flex min-h-[400px] flex-col items-start justify-center py-10">
          <h1 className="heading-display">Our Work</h1>
          <span aria-hidden className="mt-8 block h-px w-28 bg-linear-to-r from-white/60 to-transparent" />
          <div className="mt-10 flex items-center gap-8">
            <ButtonLink href="/contact-us" variant="ghost">LET’S TALK</ButtonLink>
            <a href="#our-work-projects" aria-label="Jump to our projects" className="block leading-none">
              <ArrowIcon className="size-10 rotate-90" strokeWidth="1.5" />
            </a>
          </div>
        </div>
      </section>

      <Section id="our-work-projects" tone="light">
        <div className="shell-content">
          <SectionHeading eyebrow="Case Studies" eyebrowStyle="line-orange" title="We Turn Ideas Into Success Stories" />
          <FilteredProjects projects={projects} />
        </div>
      </Section>

      <Roadmap dark />
      <Section id="our-work-blogs" tone="light">
        <div className="shell-content">
          <SectionHeading eyebrow="Blogs" eyebrowStyle="line-orange" title="Insights & Ideas" />
          <div className="grid gap-10 md:grid-cols-3 md:gap-6">
            {posts.map((post) => (
              <Reveal key={post.title} as="article">
                <Link href={post.href} className="group flex flex-col gap-3">
                  <div className="relative aspect-[1.55] overflow-hidden rounded-card bg-navy">
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      fill
                      sizes="(min-width: 48rem) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 text-xs font-extrabold tracking-[.14em] text-orange uppercase">{post.category}</p>
                  <h3 className="text-2xl leading-snug font-semibold tracking-tight text-balance transition-colors group-hover:text-orange">{post.title}</h3>
                  <time dateTime={post.date} className="text-sm text-slate">{dateFormat.format(new Date(post.date))}</time>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
      <WorkTogether id="our-work-cta" />
      <ConsultationEnquiry id="our-work-enquiry" />
    </>
  );
}
