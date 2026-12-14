import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ConsultationEnquiry from "@/components/sections/ConsultationEnquiry";
import WorkTogether from "@/components/sections/WorkTogether";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/icons";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { caseStudyHref, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

const withStudy = projects.filter((p) => p.caseStudy);
const find = (slug: string) => withStudy.find((p) => p.caseStudy!.slug === slug);

export function generateStaticParams() {
  return withStudy.map((p) => ({ slug: p.caseStudy!.slug }));
}

export async function generateMetadata({ params }: PageProps<"/our-work/[slug]">): Promise<Metadata> {
  const project = find((await params).slug);
  if (!project) return {};
  const study = project.caseStudy!;
  return pageMetadata({
    title: `${study.name} Case Study | IT Services Hobart`,
    description: study.intro,
    path: caseStudyHref(study),
  });
}

export default function CaseStudyPage({ params }: PageProps<"/our-work/[slug]">) {
  return (
    <>
      <Suspense fallback={<section className="min-h-[640px] bg-white" />}>
        <CaseStudyDetails params={params} />
      </Suspense>
      <WorkTogether id="case-study-cta" />
      <ConsultationEnquiry id="case-study-enquiry" />
    </>
  );
}

async function CaseStudyDetails({ params }: Pick<PageProps<"/our-work/[slug]">, "params">) {
  const project = find((await params).slug);
  if (!project) notFound();
  const study = project.caseStudy!;
  const platforms = study.meta.find(([label]) => label === "Platforms")?.[1].split(", ") ?? [];
  const image = (className: string, sizes: string, priority = false) => (
    <Image src={project.image.src} alt={project.image.alt} fill priority={priority} sizes={sizes} className={className} />
  );

  return (
    <>
      {/* Overview */}
      <Section id="case-study-overview" tone="light" className="pt-10! pb-12! lg:pt-14!">
        <div className="shell-content">
          <Link href="/our-work" className="inline-flex items-center gap-3 text-sm font-extrabold text-slate transition-colors hover:text-orange">
            <ArrowIcon className="size-4 rotate-180" /> All case studies
          </Link>
          <div className="mt-8 grid items-center gap-10 md:grid-cols-[1.55fr_1fr] md:gap-16">
            <Reveal>
              <p className="eyebrow text-orange">{project.category}</p>
              <h1 className="heading-display mt-4">{study.name}</h1>
              <p className="body-text mt-5 max-w-xl text-slate">{study.intro}</p>
              <dl className="mt-8 grid max-w-xl grid-cols-2 gap-x-7 gap-y-5">
                {study.meta.map(([label, value]) => (
                  <div key={label} className="border-t border-line pt-3">
                    <dt className="text-sm text-slate">{label}</dt>
                    <dd className="mt-1 text-lg font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal className="relative mx-auto h-[clamp(340px,34vw,440px)] w-full max-w-[350px] overflow-hidden rounded-card bg-cloud">
              <video src={project.video} poster={project.image.src} muted loop playsInline autoPlay aria-hidden="true" className="size-full object-cover" />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Challenge */}
      <Section id="case-study-challenge" tone="light" className="pt-12! pb-8!">
        <div className="shell-content grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal className="relative aspect-3/2 max-h-[370px] overflow-hidden rounded-card bg-cloud max-md:order-last">
            {image("object-cover", "(min-width: 48rem) 50vw, 100vw")}
          </Reveal>
          <Copy eyebrow="01 / Case Study" title="The Challenge" paragraphs={study.challenge} />
        </div>
      </Section>

      {/* Approach */}
      <Section id="case-study-approach" tone="light" className="pt-8! pb-16!">
        <div className="shell-content grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Copy eyebrow="02 / Case Study" title="The Approach" paragraphs={study.approach} />
          <Reveal className="grid h-[clamp(265px,28vw,345px)] grid-cols-[1.15fr_.85fr] gap-3">
            <div className="flex flex-col items-center justify-center gap-4 rounded-card bg-charcoal p-4 text-white">
              <div className="grid aspect-square w-[min(65%,150px)] animate-[spin_18s_linear_infinite] place-items-center rounded-full border border-white/15 bg-[repeating-radial-gradient(circle,#ffffff0a_0_2px,transparent_3px_8px),radial-gradient(circle,var(--color-orange)_0_13%,#2a2a2a_14%_60%,#141414_61%)] shadow-[0_18px_30px_#0005] motion-reduce:animate-none">
                <span aria-hidden className="text-3xl">♪</span>
              </div>
              <div aria-hidden className="flex h-11 items-center gap-1">
                {[12, 28, 17, 38, 22, 45, 31, 16, 36, 44, 26, 12, 30, 18, 10].map((h, i) => (
                  <i
                    key={i}
                    className="w-1 animate-[sound-bar_1.5s_ease-in-out_infinite_alternate] rounded-full bg-orange motion-reduce:animate-none"
                    style={{ height: h, animationDelay: `${-i * 0.12}s` }}
                  />
                ))}
              </div>
              <p className="text-sm text-fog">Audio &amp; lyrics</p>
            </div>
            <div className="relative overflow-hidden rounded-card bg-charcoal">
              {image("object-cover", "(min-width: 48rem) 20vw, 40vw")}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Key features */}
      <Section id="case-study-features" tone="light">
        <div className="shell-content grid items-start gap-10 md:grid-cols-[.56fr_1.44fr] md:gap-16">
          <Reveal>
            <p className="eyebrow text-orange">03 / Case Study</p>
            <h2 className="heading-xl mt-3">Key Features</h2>
          </Reveal>
          <div>
            {study.features.map((feature) => (
              <Reveal key={feature.title} className="border-t border-line py-5 last:border-b">
                <h3 className="heading-item">{feature.title}</h3>
                <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-slate marker:text-orange">
                  {feature.points.map((point) => (
                    <li key={point} className="body-text">{point}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Platform experience */}
      <Section id="case-study-experience" tone="muted">
        <div className="shell-content grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Copy eyebrow="04 / Case Study" title="Platform Experience" paragraphs={[study.experience]}>
            <div className="mt-5 flex gap-2.5">
              {platforms.map((p) => (
                <span key={p} className="rounded-full border border-line px-5 py-2.5 text-sm font-bold">{p}</span>
              ))}
            </div>
          </Copy>
          <Reveal className="relative mx-auto aspect-4/5 w-full max-w-[360px] overflow-hidden rounded-card bg-charcoal">
            <video src={project.video} poster={project.image.src} muted loop playsInline autoPlay aria-hidden="true" className="size-full object-cover" />
          </Reveal>
        </div>
      </Section>
    </>
  );
}

function Copy({ eyebrow, title, paragraphs, children }: { eyebrow: string; title: string; paragraphs: string[]; children?: React.ReactNode }) {
  return (
    <Reveal>
      <p className="eyebrow text-orange">{eyebrow}</p>
      <h2 className="heading-xl mt-3">{title}</h2>
      <div className="mt-5 flex flex-col gap-3.5">
        {paragraphs.map((text) => (
          <p key={text} className="body-text text-slate">{text}</p>
        ))}
      </div>
      {children}
    </Reveal>
  );
}
