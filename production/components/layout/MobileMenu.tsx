"use client";

import Link from "next/link";
import { useId, useState } from "react";
import Collapse from "@/components/ui/Collapse";
import { ChevronIcon, PhoneIcon } from "@/components/ui/icons";
import { navLinks } from "@/content/navigation";
import { serviceHref, services } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const itemClass = "rounded-[14px] px-3 py-3 text-left font-semibold hover:bg-mist";

type MobileMenuProps = { id: string; onNavigate: () => void };

/** Menu for phones and tablets. Scrolls if it's taller than the screen, as on phones in landscape. */
export default function MobileMenu({ id, onNavigate }: MobileMenuProps) {
  const servicesId = useId();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [home, ...otherLinks] = navLinks;

  return (
    <div
      id={id}
      className="panel absolute inset-x-0 top-full flex max-h-[calc(100dvh-var(--header-height)-1rem)] flex-col gap-1 overflow-y-auto overscroll-contain p-4 lg:hidden"
    >
      <Link href={home.href} onClick={onNavigate} className={itemClass}>{home.label}</Link>

      {/* One flex item, so the closed list doesn't add a gap. */}
      <div>
        <button
          type="button"
          aria-expanded={servicesOpen}
          aria-controls={servicesId}
          onClick={() => setServicesOpen((v) => !v)}
          className={cn(itemClass, "flex w-full items-center justify-between")}
        >
          Services
          <ChevronIcon className={cn("w-3 transition-transform", servicesOpen && "rotate-180")} />
        </button>
        <Collapse open={servicesOpen} id={servicesId}>
          <ul className="mb-2 ml-3 border-l-2 border-line pl-2">
            {services.map(({ id: serviceId, title }) => (
              <li key={serviceId}>
                <Link
                  href={serviceHref(title)}
                  onClick={onNavigate}
                  className="block rounded-[14px] px-3 py-2.5 text-slate hover:bg-mist"
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </Collapse>
      </div>

      {otherLinks.map((link) => (
        <Link key={link.href} href={link.href} onClick={onNavigate} className={itemClass}>
          {link.label}
        </Link>
      ))}

      <a href={site.phone.href} className="btn btn-primary mt-2 shrink-0">
        <span className="flex items-center gap-2">
          <PhoneIcon className="size-4" />
          {site.phone.label}
        </span>
      </a>
    </div>
  );
}
