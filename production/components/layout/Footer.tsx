import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "About Us",
    links: [
      ["/about-us", "About IT Services Hobart"],
      ["/#featured-projects", "Featured Projects"],
      ["/#client-voices", "Client Voices"],
      ["/#blog-insights", "Blog"],
      ["/contact-us", "Contact"],
    ],
  },
  {
    title: "Services",
    links: [
      "Business Email & Hosting",
      "Web Development",
      "Software Development",
      "Digital Marketing",
      "Mobile App Development",
      "Onsite Technical Support",
    ].map((s) => ["/#services", s]),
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
    <footer className="contour-bg bg-charcoal px-6 pt-12 text-white md:px-[7vw] md:pt-16">
      <div className="relative z-10 mx-auto grid w-full max-w-[1260px] grid-cols-1 gap-[42px_28px] pb-[42px] min-[471px]:grid-cols-2 md:grid-cols-[1.2fr_1fr_1fr] md:gap-[46px_38px] md:pb-[54px] lg:grid-cols-[1.25fr_.82fr_1.08fr_1fr_1.05fr] lg:gap-[38px]">
        <div className="col-span-full md:col-span-1 md:row-span-2 lg:row-span-1">
          <h3 className="heading-label">Hobart Office</h3>
          <p className="mb-5 text-sm leading-[1.65]">
            Local IT expertise for businesses across Hobart and Southern Tasmania.
          </p>
          <Image
            src="/assets/images/logo-it-services-hobart.webp"
            alt="IT Services Hobart"
            width={168}
            height={80}
            className="my-5 h-auto w-[168px]"
          />
          <a href="tel:0410576590" className="mb-3 block text-sm leading-[1.65] hover:text-orange">0410 576 590</a>
          <a href="mailto:info@itserviceshobart.com.au" className="mb-3 block text-sm leading-[1.65] hover:text-orange">
            info@itserviceshobart.com.au
          </a>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="heading-label">{col.title}</h3>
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
          © Copyright 2026 <strong className="font-bold text-white">IT Service Hobart.</strong> All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
