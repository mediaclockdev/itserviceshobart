import Image from "next/image";
import { ArrowIcon } from "@/components/ui/icons";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { posts } from "@/content/home";

const dateFormat = new Intl.DateTimeFormat("en-AU", { dateStyle: "long", timeZone: "UTC" });

export default function BlogInsights() {
  return (
    <Section id="blog-insights" tone="dark">
      <div className="shell-content">
        <SectionHeading layout="center" eyebrow="Blogs" eyebrowStyle="pill" title="Insights & Ideas" />

        <div className="flex flex-col gap-14">
          {posts.map((post) => (
            <PostRow key={post.title} {...post} />
          ))}
        </div>

        <div className="mt-heading text-center">
          {/* TODO: link to the blog page when it exists. */}
          <ButtonLink href="#blog-insights" variant="ghost">VIEW MORE BLOGS</ButtonLink>
        </div>
      </div>
    </Section>
  );
}

function PostRow({ category, title, excerpt, date, href, image }: (typeof posts)[number]) {
  return (
    <article className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
      <div className="relative aspect-video overflow-hidden rounded-card bg-navy">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 80rem) 566px, (min-width: 48rem) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        <p className="w-fit rounded-full border border-white/70 px-3.5 py-2 text-xs leading-none font-extrabold tracking-[.14em] uppercase">
          {category}
        </p>
        <h3 className="mt-6 text-3xl leading-tight font-semibold tracking-tight text-balance lg:text-4xl">
          <Link href={href} className="transition-colors hover:text-orange">{title}</Link>
        </h3>
        <p className="mt-5 text-lg leading-relaxed text-fog">{excerpt}</p>
        <div className="mt-3 flex items-center justify-between gap-5 text-sm">
          <time dateTime={date} className="text-fog">{dateFormat.format(new Date(date))}</time>
          <Link
            href={href}
            aria-label={`Read article: ${title}`}
            className="tap-link gap-1 font-extrabold transition-colors hover:text-orange"
          >
            READ ARTICLE <ArrowIcon className="inline size-4 align-[-2px]" />
          </Link>
        </div>
      </div>
    </article>
  );
}
