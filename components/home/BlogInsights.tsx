import AutoAdvance from "@/components/ui/AutoAdvance";
import Image from "next/image";
import { ArrowIcon } from "@/components/ui/icons";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { posts } from "@/content/home";
import { cn } from "@/lib/cn";

const dateFormat = new Intl.DateTimeFormat("en-AU", { dateStyle: "long", timeZone: "UTC" });

/** `aligned` uses the standard line label and lines up the date rows across the phone cards. Off on /dummyhomepage, which stays as it was. */
export default function BlogInsights({ aligned = false }: { aligned?: boolean }) {
  return (
    <Section id="blog-insights" tone="dark">
      <div className="shell-content">
        <SectionHeading layout="center" eyebrow="Blogs" eyebrowStyle={aligned ? "line" : "pill"} title="Insights & Ideas" />

        <AutoAdvance dotsLabel="Blog post" dark className="flex flex-col gap-10 md:gap-14 max-md:-mx-4 max-md:snap-x max-md:snap-mandatory max-md:scroll-px-4 max-md:flex-row max-md:gap-4 max-md:overflow-x-auto max-md:overflow-y-hidden max-md:px-4 max-md:pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {posts.map((post) => (
            <PostRow key={post.title} aligned={aligned} {...post} />
          ))}
        </AutoAdvance>

        <div className="mt-heading text-center">
          {/* TODO: link to the blog page when it exists. */}
          <ButtonLink href="#blog-insights" variant="ghost">VIEW MORE BLOGS</ButtonLink>
        </div>
      </div>
    </Section>
  );
}

function PostRow({ aligned, category, title, excerpt, date, href, image }: (typeof posts)[number] & { aligned: boolean }) {
  return (
    <article
      className={cn(
        "grid items-center gap-6 max-md:w-[85%] max-md:shrink-0 max-md:snap-start max-md:content-start md:grid-cols-2 md:gap-12",
        aligned && "max-md:flex max-md:flex-col max-md:items-stretch",
      )}
    >
      <div className="relative aspect-video overflow-hidden rounded-card bg-navy">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 80rem) 566px, (min-width: 48rem) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className={cn(aligned && "max-md:flex max-md:flex-1 max-md:flex-col")}>
        <p className="w-fit rounded-full border border-white/70 px-3.5 py-2 text-xs leading-none font-extrabold tracking-[.14em] uppercase">
          {category}
        </p>
        <h3 className="mt-4 md:mt-6 text-2xl md:text-3xl leading-tight font-semibold tracking-tight text-balance lg:text-4xl">
          <Link href={href} className="transition-colors hover:text-orange">{title}</Link>
        </h3>
        <p className="mt-3 md:mt-5 text-base md:text-lg leading-relaxed text-fog">{excerpt}</p>
        <div className={cn("mt-3 flex items-center justify-between gap-5 text-sm", aligned && "max-md:mt-auto max-md:pt-3")}>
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
