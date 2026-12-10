import Image from "next/image";
import Link from "next/link";
import { serviceHref, services } from "@/content/services";
import { site } from "@/content/site";

const columns = [
  {
    title: "About Us",
    links: [
      ["/about-us", "IT Services Hobart"],
      ["/#featured-projects", "Featured Projects"],
      ["/#client-voices", "Client Voices"],
      ["/#blog-insights", "Blog"],
      ["/contact-us", "Contact"],
    ],
  },
  {
    title: "Services",
    links: services.map((s) => [serviceHref(s.title), s.title]),
  },
  {
    title: "Who We Help",
    links: [
      "Startups & New Ventures",
      "Local Small Businesses",
      "Growing Service Teams",
      "Established Organisations",
    ].map((s) => ["/#who-we-help", s]),
  },
  {
    title: "Project Roadmap",
    links: [
      ...[
        "Discovery & Planning",
        "Strategy & Architecture",
        "Design & Development",
        "Testing & Quality Assurance",
        "Launch, Support & Maintenance",
      ].map((s) => ["/#delivery-framework", s]),
      ["#", "Privacy Policy"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="contour-bg bg-charcoal px-4 pt-12 text-white md:px-[7vw] md:pt-16">
      <div className="relative z-10 mx-auto grid w-full max-w-[1260px] grid-cols-2 gap-x-4 gap-y-8 pb-8 md:grid-cols-[1.2fr_1fr_1fr] md:gap-[46px_38px] md:pb-[54px] lg:grid-cols-[1.25fr_.82fr_1.08fr_1fr_1.05fr] lg:gap-[38px]">
        <div className="col-span-full md:col-span-1 md:row-span-2 lg:row-span-1">
          <h3 className="heading-label">Office</h3>
          <p>111 Macquarie St, Hobart TAS 7000, Australia</p>
          <Image
            src="/assets/images/shared/brand/logo-it-services-hobart.webp"
            alt="IT Services Hobart"
            width={168}
            height={80}
            className="my-5 h-auto w-[168px]"
          />
          <a
            href={site.phone.href}
            className="flex items-center gap-2 py-[11px] text-sm leading-[1.65] hover:text-orange lg:mb-3 lg:py-0"
          >
            <Image src="/assets/icons/services/dialer.svg" alt="Mobile" width={20} height={20} />
            {site.phone.label}
          </a>
          <a
            href={site.landline.href}
            className="flex items-center gap-2 py-[11px] text-sm leading-[1.65] hover:text-orange lg:mb-3 lg:py-0"
          >
            <Image src="/assets/icons/services/landline.svg" alt="Landline" width={20} height={20} />
            {site.landline.label}
          </a>
          <a
            href={site.email.href}
            className="block py-[11px] text-sm leading-[1.65] hover:text-orange lg:mb-3 lg:py-0"
          >
            {site.email.label}
          </a>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="heading-label max-lg:mb-2">{col.title}</h3>
            {col.links.map(([href, label]) => (
              <Link key={label} href={href} className="link-dark">
                {label}
              </Link>
            ))}
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1260px] items-center justify-center border-t border-white/30 py-[22px] text-center text-[13px] text-fog md:min-h-[76px] md:py-0 md:text-sm">
        <p>
          © Copyright 2026{" "}
          <strong className="font-bold text-white">{site.name}.</strong> All
          Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
