import Image from "next/image";
import CountUp from "@/components/ui/CountUp";
import { stats, type Stat } from "@/content/stats";

/** Company numbers as image cards. */
export default function StatCards() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}

function StatCard({ label, value, image }: Stat) {
  return (
    <article className="flex flex-col overflow-hidden rounded-card border border-b-[6px] border-line border-b-orange bg-white shadow-card">
      <Image
        src={image.src}
        alt={image.alt}
        width={478}
        height={267}
        sizes="(min-width: 64rem) 280px, (min-width: 40rem) 50vw, 100vw"
        className="aspect-7/3 w-full object-cover max-sm:hidden"
      />
      <div className="flex flex-1 flex-col px-4 pt-4 pb-4 sm:px-6 sm:pt-3 sm:pb-5">
        {/* The number first, then what it counts. */}
        <CountUp value={value} className="text-4xl sm:text-5xl font-extrabold tracking-tighter tabular-nums xl:text-6xl" />
        <span aria-hidden="true" className="mt-3 mb-3 h-[5px] w-12 rounded-full bg-orange" />
        <h3 className="flex min-h-12 items-start text-base sm:text-xl leading-tight font-extrabold tracking-tight">{label}</h3>
      </div>
    </article>
  );
}
