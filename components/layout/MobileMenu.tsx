"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import Collapse from "@/components/ui/Collapse";
import { ChevronIcon, CloseIcon } from "@/components/ui/icons";
import { navLinks, serviceCategories } from "@/content/navigation";
import { serviceHref } from "@/content/services";
import { cn } from "@/lib/cn";

const itemClass = "text-4xl font-bold tracking-tight transition-colors hover:text-orange";

type MobileMenuProps = { id: string; onNavigate: () => void };

/** Full-screen menu for phones and tablets, centred over a dimmed page. Scrolls if it's taller than the screen. */
export default function MobileMenu({ id, onNavigate }: MobileMenuProps) {
  const servicesId = useId();
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [home, ...otherLinks] = navLinks;
  const onServicePage = !navLinks.some((link) => link.href === pathname);

  // The page behind stays put while the menu is open.
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const link = (href: string, label: string) => (
    <Link
      key={href}
      href={href}
      onClick={onNavigate}
      aria-current={pathname === href ? "page" : undefined}
      className={cn(itemClass, pathname === href && "text-orange")}
    >
      {label}
    </Link>
  );

  return (
    <div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/85 text-white backdrop-blur-md transition-opacity duration-300 starting:opacity-0 lg:hidden"
    >
      <div className="flex min-h-full flex-col items-center justify-center gap-7 px-6 py-16 text-center">
        <button type="button" onClick={onNavigate} aria-label="Close menu" className="mb-4 grid size-12 cursor-pointer place-items-center hover:text-orange">
          <CloseIcon className="size-9" />
        </button>

        {link(home.href, home.label)}

        <div>
          <button
            type="button"
            aria-expanded={servicesOpen}
            aria-controls={servicesId}
            onClick={() => setServicesOpen((v) => !v)}
            className={cn(itemClass, "inline-flex cursor-pointer items-center gap-3", (servicesOpen || onServicePage) && "text-orange")}
          >
            Services
            <ChevronIcon className={cn("w-4 transition-transform", servicesOpen && "rotate-180")} />
          </button>
          <Collapse open={servicesOpen} id={servicesId}>
            {/* One category open at a time, each a row with its own chevron. */}
            <div className="mt-5 w-[min(340px,calc(100vw-3rem))] border-t border-white/15 text-left">
              {serviceCategories.map((category) => {
                const open = openCategory === category.key;
                return (
                  <div key={category.key} className="border-b border-white/15">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`${servicesId}-${category.key}`}
                      onClick={() => setOpenCategory(open ? null : category.key)}
                      className={cn("flex w-full cursor-pointer items-center justify-between gap-4 px-3 py-4 text-left text-lg font-semibold hover:text-orange", open && "text-orange")}
                    >
                      {category.label}
                      <ChevronIcon className={cn("w-3.5 shrink-0 transition-transform", open && "rotate-180")} />
                    </button>
                    <Collapse open={open} id={`${servicesId}-${category.key}`}>
                      <ul className="pb-3">
                        {category.services.map(([icon, title, , href]) => (
                          <li key={title}>
                            <Link
                              href={href ?? serviceHref(title)}
                              onClick={onNavigate}
                              className="flex items-center gap-3 px-3 py-2 text-white/75 hover:text-orange"
                            >
                              <Image src={icon} alt="" width={20} height={20} />
                              {title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </Collapse>
                  </div>
                );
              })}
            </div>
          </Collapse>
        </div>

        {otherLinks.map((l) => link(l.href, l.label))}

        <Link href="/#home-enquiry" onClick={onNavigate} className="btn btn-primary mt-6 shrink-0">
          Book Free Consultation
        </Link>
      </div>
    </div>
  );
}
