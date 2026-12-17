"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon, ChevronIcon, CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";
import { navLinks, serviceCategories } from "@/content/navigation";
import { serviceHref } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [megaOpen, setMegaOpen] = useState(false);

  // Transparent over a dark hero at the top of the page (heroes that start behind the header use
  // -mt-header); solid once scrolled, or on pages that start with a light section.
  const pathname = usePathname();
  const [solid, setSolid] = useState(true);
  // Slides away while scrolling down and comes back on any scroll up.
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  useEffect(() => {
    lastY.current = scrollY;
    const update = () => {
      const y = scrollY;
      const delta = y - lastY.current;
      if (Math.abs(delta) > 4) {
        // Stays put near the top, where it never covers anything it shouldn't.
        setHidden(delta > 0 && y > 120);
        lastY.current = y;
      }
      const hero = document.querySelector("main .-mt-header");
      setSolid(scrollY > 8 || !hero || hero.getBoundingClientRect().top > 0);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [pathname]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const away = hidden && !megaOpen && !mobileOpen;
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
      // The path is fixed when the click starts. Checking e.target instead fails when the click swaps the clicked
      // element out, as tapping the menu icon does: it's no longer in the nav, so the menu closed as soon as it opened.
      if (navRef.current && !e.composedPath().includes(navRef.current)) closeMenus();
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
    <header
      // Moved with `top`, not a transform: a transform would break the mobile menu's fixed full-screen layer inside it.
      style={{ top: away ? "calc(-1 * var(--header-height))" : 0 }}
      className={cn("sticky z-50 text-white transition-[top,background-color,box-shadow] duration-300 motion-reduce:transition-none", solid || megaOpen ? cn("bg-charcoal", !away && "shadow-[0_6px_24px_rgb(0_0_0/.25)]") : "bg-transparent")}>
      {/* Dims the page behind the open mega menu. */}
      {megaOpen && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 hidden bg-[rgb(5_10_14/.76)] lg:block" />
      )}
      <nav ref={navRef} className="shell lg:w-[min(1320px,calc(100%-72px))] relative z-50 flex h-header items-center justify-between">
        <Link href="/" aria-label="IT Services Hobart home" className="flex items-center">
          <Image
            src="/assets/images/shared/brand/logo-it-services-hobart.webp"
            alt="IT Services Hobart"
            // The largest size below. If only one of these matches the size on screen, Next.js shows a warning.
            width={260}
            height={88}
            loading="eager"
            className="h-16 w-[182px] object-contain sm:h-[76px] sm:w-[220px] lg:h-[78px] lg:w-[226px] min-[69rem]:h-[88px] min-[69rem]:w-[260px]"
          />
        </Link>

        <div className="hidden items-center gap-[clamp(16px,2.2vw,26px)] lg:flex min-[69rem]:gap-8">
          <Link href="/" className="nav-link">Home</Link>
          <button
            type="button"
            aria-controls="services-mega-menu"
            aria-expanded={megaOpen}
            onMouseEnter={open}
            onMouseLeave={closeSoon}
            onFocus={open}
            onClick={open}
            // Full height, so the pointer stays on it all the way down to the menu.
            className="nav-link flex h-header items-center gap-1.5"
          >
            Services
            <ChevronIcon className={`w-[11px] transition duration-250 ${megaOpen ? "rotate-180" : ""}`} />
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

        {/* Services mega menu (desktop). The image needs the extra width from xl. */}
        <div
          id="services-mega-menu"
          aria-hidden={!megaOpen}
          onMouseEnter={open}
          onMouseLeave={closeSoon}
          // The invisible strip above bridges the 10px gap below the header.
          className={cn(
            "panel absolute top-[calc(100%+10px)] left-1/2 hidden w-[min(1240px,100%)] -translate-x-1/2 grid-cols-[260px_1fr] gap-5 xl:grid-cols-[300px_1fr_270px] p-3.5 transition-all transition-discrete duration-280 before:absolute before:inset-x-0 before:bottom-full before:h-2.5 motion-reduce:transition-none",
            megaOpen
              ? "translate-y-0 lg:grid starting:-translate-y-2.5 starting:opacity-0"
              : "pointer-events-none -translate-y-2.5 opacity-0",
          )}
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
                <span className="icon-tile"><Image src={c.icon} alt="" width={26} height={26} /></span>
                <span className="flex-1">{c.label}</span>
                <ArrowIcon className={cn("size-5", active.key !== c.key && "opacity-0")} strokeWidth="2.5" />
              </button>
            ))}
          </div>

          {/* The key restarts the slide-in when the category changes. */}
          <div
            key={active.key}
            role="tabpanel"
            className="grid grid-cols-2 content-start py-[7px] transition duration-320 motion-reduce:transition-none starting:translate-x-[18px] starting:opacity-0"
          >
            {active.services.map(([icon, title, desc, href]) => (
              <Link
                key={title}
                href={href ?? serviceHref(title)}
                onClick={() => setMegaOpen(false)}
                className="group grid grid-cols-[44px_1fr_24px] items-center gap-3.5 border-r border-b border-line px-[18px] py-[22px] transition-colors hover:bg-mist [&:nth-child(2n)]:border-r-0"
              >
                <Image src={icon} alt="" width={36} height={36} />
                <span>
                  <strong className="block text-[17px] leading-[1.22] font-bold">{title}</strong>
                  <small className="mt-[5px] block text-sm leading-[1.38] text-slate">{desc}</small>
                </span>
                <ArrowIcon className="size-5 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>

          <Link
            href="/#featured-projects"
            onClick={() => setMegaOpen(false)}
            className="relative hidden min-h-[374px] overflow-hidden xl:block rounded-[20px] bg-navy text-white"
          >
            <Image src={active.visual.src} alt="" aria-hidden="true" fill sizes="270px" key={active.key} className="object-cover transition duration-500 motion-reduce:transition-none starting:translate-x-[42px] starting:opacity-0" />
            <span aria-hidden="true" className="absolute inset-x-0 top-[35%] bottom-0 bg-linear-to-b from-transparent via-[rgb(7_17_22/.56)] via-38% to-[rgb(7_17_22/.94)]" />
            <span className="absolute inset-x-5 bottom-5 text-[26px] leading-[1.02] font-extrabold">{active.visual.label}</span>
            <span className="absolute top-[17px] right-[17px] grid size-[50px] place-items-center rounded-full bg-orange"><ArrowIcon className="size-6 -rotate-45" /></span>
          </Link>
        </div>

        <MobileMenu id="mobile-menu" open={mobileOpen} onNavigate={() => setMobileOpen(false)} />
      </nav>
    </header>
  );
}
