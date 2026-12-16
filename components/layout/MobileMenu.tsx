"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState, type CSSProperties } from "react";
import Collapse from "@/components/ui/Collapse";
import { ArrowIcon, ChevronIcon, CloseIcon, PhoneIcon } from "@/components/ui/icons";
import { navLinks, serviceCategories } from "@/content/navigation";
import { serviceHref } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const EASE = "ease-[cubic-bezier(.22,1,.36,1)]";
const linkClass =
  "relative inline-flex min-h-[61px] items-center justify-center px-3 py-[13px] text-[clamp(27px,7.9vw,34px)] leading-[1.24] font-extrabold tracking-[-.8px] transition-colors duration-200 hover:text-orange";
/** Each top-level item rises in after the one before it, 65ms apart. */
const itemClass = cn(
  "translate-y-[15px] opacity-0 transition-[opacity,translate] duration-[380ms,480ms] group-data-open:translate-y-0 group-data-open:opacity-100 group-data-open:delay-[calc(65ms*var(--i)+40ms)]",
  EASE,
);

type MobileMenuProps = { id: string; open: boolean; onNavigate: () => void };

/**
 * Full-screen menu for phones and tablets, over a dark scrim. Always mounted, so it can fade out as well as in.
 * Services opens a list of categories, each opening its own services; one category at a time.
 */
export default function MobileMenu({ id, open, onNavigate }: MobileMenuProps) {
  const servicesId = useId();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [home, ...otherLinks] = navLinks;

  // Opening again starts with Services folded up.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setServicesOpen(false);
      setOpenCategory(null);
    }
  }

  // The page behind stays put while the menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const link = (href: string, label: string, i: number) => (
    <li key={href} style={{ "--i": i } as CSSProperties} className={itemClass}>
      <Link href={href} onClick={onNavigate} className={linkClass}>
        {label}
      </Link>
    </li>
  );

  return (
    <div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      data-open={open || undefined}
      className="group invisible fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/95 text-white opacity-0 transition-[opacity,visibility] duration-300 [scrollbar-width:none] data-open:visible data-open:opacity-100 motion-reduce:transition-none lg:hidden [&_*]:motion-reduce:transition-none"
    >
      <div
        className={cn(
          "flex min-h-full flex-col items-center px-6 pt-[max(38px,env(safe-area-inset-top))] pb-[max(48px,env(safe-area-inset-bottom))]",
          servicesOpen ? "justify-start" : "justify-center",
        )}
      >
        <button
          type="button"
          onClick={onNavigate}
          aria-label="Close menu"
          className={cn("mb-5 grid size-12 cursor-pointer place-items-center transition-[color,rotate] duration-300 hover:rotate-90 hover:text-orange", EASE)}
        >
          <CloseIcon className="size-8 [stroke-width:2.6]" />
        </button>

        <nav aria-label="Main" className="w-full text-center">
          <ul>
            {link(home.href, home.label, 0)}

            <li style={{ "--i": 1 } as CSSProperties} className={itemClass}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls={servicesId}
                onClick={() => {
                  setServicesOpen((v) => !v);
                  setOpenCategory(null);
                }}
                className={cn(linkClass, "cursor-pointer", servicesOpen && "text-orange")}
              >
                Services
                <ChevronIcon
                  className={cn("absolute top-1/2 left-[calc(100%+1px)] w-5 -translate-y-1/2 transition-transform duration-300", EASE, servicesOpen && "rotate-180")}
                />
              </button>
              <Collapse open={servicesOpen} id={servicesId} className={cn("transition-[grid-template-rows,opacity] duration-[350ms,250ms]", EASE, servicesOpen ? "opacity-100" : "opacity-0")}>
                <ul className="mx-auto mt-1 mb-3 max-w-[340px] border-y border-white/15 text-left">
                  {serviceCategories.map((category) => {
                    const catOpen = openCategory === category.key;
                    return (
                      <li key={category.key} className="border-white/10 not-first:border-t">
                        <button
                          type="button"
                          aria-expanded={catOpen}
                          aria-controls={`${servicesId}-${category.key}`}
                          onClick={() => setOpenCategory(catOpen ? null : category.key)}
                          className={cn(
                            "flex min-h-[53px] w-full cursor-pointer items-center justify-between gap-3 px-3 py-[13px] text-left text-base leading-[1.35] font-bold transition-colors hover:text-orange",
                            catOpen && "text-orange",
                          )}
                        >
                          {category.label}
                          <ChevronIcon className={cn("w-3.5 shrink-0 transition-transform duration-300", EASE, catOpen && "rotate-180")} />
                        </button>
                        <Collapse
                          open={catOpen}
                          id={`${servicesId}-${category.key}`}
                          className={cn("transition-[grid-template-rows,opacity] duration-[320ms,200ms]", EASE, catOpen ? "opacity-100" : "opacity-0")}
                        >
                          <ul className="pr-3 pl-5">
                            {category.services.map(([icon, title, desc, href]) => (
                              <li key={title} className="border-l border-orange/45 last:mb-3">
                                <Link
                                  href={href ?? serviceHref(title)}
                                  onClick={onNavigate}
                                  title={desc}
                                  className="flex min-h-[42px] items-center justify-between gap-3 py-[9px] pl-[13px] text-sm leading-[1.4] font-semibold text-[#ddd] transition-colors hover:text-orange"
                                >
                                  <span className="flex items-center gap-3">
                                    <Image src={icon} alt="" width={22} height={22} className="shrink-0" />
                                    {title}
                                  </span>
                                  <ArrowIcon aria-hidden="true" className="size-4 shrink-0 -rotate-45 text-orange" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </Collapse>
                      </li>
                    );
                  })}
                </ul>
              </Collapse>
            </li>

            {otherLinks.map((l, i) => link(l.href, l.label, i + 2))}
          </ul>
        </nav>

        <Link
          href="/contact-us"
          onClick={onNavigate}
          className={cn(
            "mt-[22px] inline-flex min-h-[54px] translate-y-3 items-center justify-center rounded-full bg-orange px-[27px] text-base font-bold tracking-[-.25px] opacity-0 transition-[opacity,translate,background-color] duration-[400ms,450ms,200ms] hover:bg-[#d7391c] group-data-open:translate-y-0 group-data-open:opacity-100 group-data-open:delay-[390ms]",
            EASE,
          )}
        >
          Book Free Consultation
        </Link>
      </div>

      {/* Hidden while Services is open, where it would cover the list. */}
      <a
        href={site.phone.href}
        aria-label={`Call ${site.phone.label}`}
        className={cn(
          "fixed right-[22px] bottom-[max(24px,env(safe-area-inset-bottom))] grid size-[54px] scale-[.85] place-items-center rounded-full bg-orange opacity-0 transition-[opacity,scale,background-color] duration-300 hover:bg-[#d7391c]",
          EASE,
          !servicesOpen && "group-data-open:scale-100 group-data-open:opacity-100",
          servicesOpen && "pointer-events-none",
        )}
      >
        <PhoneIcon className="size-6" />
      </a>
    </div>
  );
}
