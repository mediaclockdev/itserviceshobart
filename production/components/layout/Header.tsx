"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const categories = [
  {
    key: "plan",
    icon: "P",
    label: "Plan & Strategy",
    visual: { src: "/assets/images/mega-strategy-planning.png", label: "Strategy & Planning" },
    services: [
      ["◌", "Technology Consulting", "Practical advice for Hobart businesses"],
      ["◇", "Product Planning", "Scope, roadmap and delivery priorities"],
      ["▦", "UX & UI Design", "Clear experiences for websites and apps"],
      ["◎", "Digital Strategy", "A focused plan for sustainable growth"],
    ],
  },
  {
    key: "build",
    icon: "B",
    label: "Build & Develop",
    visual: { src: "/assets/images/mega-web-app-development.png", label: "Web & App Development" },
    services: [
      ["⌘", "Web Development", "Fast, scalable business websites"],
      ["▣", "Web Applications", "Purpose-built browser-based systems"],
      ["◫", "Mobile App Development", "iOS and Android app experiences"],
      ["⚙", "Software Development", "Reliable tools shaped around operations"],
    ],
  },
  {
    key: "growth",
    icon: "G",
    label: "Digital Growth",
    visual: { src: "/assets/images/mega-digital-growth.png", label: "Digital Growth" },
    services: [
      ["↗", "Search Engine Optimisation", "Improve visibility in local search"],
      ["✦", "Branding & Creative", "Consistent identity across every channel"],
      ["◉", "Digital Marketing", "Campaigns built to attract real enquiries"],
      ["▥", "Content & Social", "Useful content that supports conversion"],
    ],
  },
  {
    key: "integrate",
    icon: "I",
    label: "Integrate & Modernise",
    visual: { src: "/assets/images/mega-connected-business-systems.png", label: "Connected Business Systems" },
    services: [
      ["⇄", "System Integration", "Connect the tools your team relies on"],
      ["⌁", "CRM & POS Solutions", "Unify customer and sales workflows"],
      ["☁", "Cloud Migration", "Move systems securely with less disruption"],
      ["✉", "Business Email & Hosting", "Managed, secure and dependable setup"],
    ],
  },
  {
    key: "support",
    icon: "S",
    label: "Support & Scale",
    visual: { src: "/assets/images/mega-support-maintenance.png", label: "Support & Maintenance" },
    services: [
      ["✓", "Ongoing Support", "Responsive help whenever it is needed"],
      ["⌁", "Website Maintenance", "Updates, monitoring and improvements"],
      ["◆", "Security & Backups", "Protect essential systems and information"],
      ["⚡", "Onsite Technical Support", "Local assistance across Hobart"],
    ],
  },
];

const links = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/#blog-insights", label: "Blogs" },
  { href: "/contact-us", label: "Contact" },
];

export default function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState(categories[0]);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const open = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMegaOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMegaOpen(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="relative z-50 bg-charcoal text-white">
      <nav ref={navRef} className="shell relative flex h-[76px] items-center justify-between md:h-[88px]">
        <Link href="/" aria-label="IT Services Hobart home" className="flex items-center">
          <Image
            src="/assets/images/logo-it-services-hobart.webp"
            alt="IT Services Hobart"
            width={218}
            height={70}
            priority
            className="h-[54px] w-auto md:h-[70px]"
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="nav-link">Home</Link>
          <button
            type="button"
            aria-controls="services-mega-menu"
            aria-expanded={megaOpen}
            onMouseEnter={open}
            onMouseLeave={closeSoon}
            onFocus={open}
            onClick={open}
            className="nav-link flex items-center gap-1.5"
          >
            Services
            <svg aria-hidden="true" viewBox="0 0 12 8" width="11" height="7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`transition ${megaOpen ? "rotate-180" : ""}`}>
              <polyline points="1.5 1.75 6 6.25 10.5 1.75" />
            </svg>
          </button>
          {links.slice(1).map((l) => (
            <Link key={l.href} href={l.href} className="nav-link">{l.label}</Link>
          ))}
          <a href="tel:0410576590" className="btn-pill">☎&nbsp; 0410 576 590</a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="grid size-[42px] place-items-center rounded-[10px] bg-white text-navy md:hidden"
        >
          {mobileOpen ? "×" : "☰"}
        </button>

        {/* Services mega menu (desktop) */}
        <div
          id="services-mega-menu"
          aria-hidden={!megaOpen}
          onMouseEnter={open}
          onMouseLeave={closeSoon}
          className={`panel absolute top-full left-1/2 hidden w-[min(1240px,100%)] -translate-x-1/2 grid-cols-[300px_1fr_270px] gap-5 p-3.5 ${megaOpen ? "md:grid" : ""}`}
        >
          <div role="tablist" aria-label="Service categories" className="flex flex-col gap-2.5 rounded-[20px] bg-mist p-3">
            {categories.map((c) => (
              <button
                key={c.key}
                type="button"
                role="tab"
                aria-selected={active.key === c.key}
                onMouseEnter={() => setActive(c)}
                onFocus={() => setActive(c)}
                onClick={() => setActive(c)}
                className={`flex min-h-[62px] items-center gap-3 rounded-[14px] px-[13px] py-[9px] text-left text-[15px] leading-[1.15] font-[750] transition-colors ${active.key === c.key ? "bg-navy text-white" : "hover:bg-white"}`}
              >
                <span className="icon-tile">{c.icon}</span>
                <span className="flex-1">{c.label}</span>
                <b className="text-[22px] font-black">→</b>
              </button>
            ))}
          </div>

          <div role="tabpanel" className="grid grid-cols-2 content-start py-[7px]">
            {active.services.map(([icon, title, desc]) => (
              <Link
                key={title}
                href="/#services"
                onClick={() => setMegaOpen(false)}
                className="group grid grid-cols-[44px_1fr_24px] items-center gap-3.5 border-r border-b border-line px-[18px] py-[22px] transition-colors hover:bg-mist [&:nth-child(2n)]:border-r-0"
              >
                <span className="text-[27px] text-orange">{icon}</span>
                <span>
                  <strong className="block text-[17px] leading-[1.22] font-bold">{title}</strong>
                  <small className="mt-[5px] block text-sm leading-[1.38] text-slate">{desc}</small>
                </span>
                <i className="text-xl not-italic transition-transform group-hover:translate-x-1">→</i>
              </Link>
            ))}
          </div>

          <Link
            href="/#featured-projects"
            onClick={() => setMegaOpen(false)}
            className="relative min-h-[374px] overflow-hidden rounded-[20px] bg-navy text-white"
          >
            <Image src={active.visual.src} alt="" aria-hidden="true" fill sizes="270px" className="object-cover" />
            <span className="absolute inset-x-[25px] bottom-[25px] text-[26px] leading-[1.02] font-extrabold">{active.visual.label}</span>
            <span className="absolute top-[17px] right-[17px] grid size-[50px] place-items-center rounded-full bg-orange text-2xl">↗</span>
          </Link>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="panel absolute inset-x-0 top-full flex flex-col gap-1 p-4 md:hidden">
            {[links[0], { href: "/#services", label: "Services" }, ...links.slice(1)].map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="rounded-[14px] px-3 py-3 font-semibold hover:bg-mist">
                {l.label}
              </Link>
            ))}
            <a href="tel:0410576590" className="btn-pill mt-2 text-center">☎&nbsp; 0410 576 590</a>
          </div>
        )}
      </nav>
    </header>
  );
}
