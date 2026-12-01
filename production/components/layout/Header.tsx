"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronIcon, CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";
import { navLinks, serviceCategories } from "@/content/navigation";
import { serviceHref } from "@/content/services";
import { site } from "@/content/site";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState(serviceCategories[0]);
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
    const closeMenus = () => {
      setMegaOpen(false);
      setMobileOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) closeMenus();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenus();
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    // Only the nav is positioned: a hero using `relative -mt-header` covers the
    // header background while the nav stays on top.
    <header className="bg-charcoal text-white">
      <nav ref={navRef} className="shell relative z-50 flex h-header items-center justify-between">
        <Link href="/" aria-label="IT Services Hobart home" className="flex items-center">
          <Image
            src="/assets/images/shared/brand/logo-it-services-hobart.webp"
            alt="IT Services Hobart"
            width={147}
            height={70}
            loading="eager"
            className="h-[54px] w-auto md:h-[70px]"
          />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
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
            <ChevronIcon className={`w-[11px] transition ${megaOpen ? "rotate-180" : ""}`} />
          </button>
          {navLinks.slice(1).map((l) => (
            <Link key={l.href} href={l.href} className="nav-link">{l.label}</Link>
          ))}
          <a href={site.phone.href} className="btn-pill"><PhoneIcon className="mr-1.5 inline size-4" />{site.phone.label}</a>
        </div>

        <div className="flex gap-2 lg:hidden">
          <a
            href={site.phone.href}
            aria-label={`Call ${site.phone.label}`}
            className="grid size-11 place-items-center rounded-[10px] bg-orange-strong text-white"
          >
            <PhoneIcon className="size-5" />
          </a>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-[10px] bg-white text-navy"
          >
            {mobileOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>

        {/* Services mega menu (desktop) */}
        <div
          id="services-mega-menu"
          aria-hidden={!megaOpen}
          onMouseEnter={open}
          onMouseLeave={closeSoon}
          className={`panel absolute top-full left-1/2 hidden w-[min(1240px,100%)] -translate-x-1/2 grid-cols-[300px_1fr_270px] gap-5 p-3.5 ${megaOpen ? "lg:grid" : ""}`}
        >
          <div role="tablist" aria-label="Service categories" className="flex flex-col gap-2.5 rounded-[20px] bg-mist p-3">
            {serviceCategories.map((c) => (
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
                href={serviceHref(title)}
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

        {mobileOpen && <MobileMenu id="mobile-menu" onNavigate={() => setMobileOpen(false)} />}
      </nav>
    </header>
  );
}
