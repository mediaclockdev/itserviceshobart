import Image from "next/image";
import Link from "next/link";
import HomeLink from "@/components/ui/HomeLink";
import { serviceCategories } from "@/content/navigation";
import { serviceHref } from "@/content/services";
import { site } from "@/content/site";
import {
  MailIcon,
  MapPinIcon,
  FacebookIcon,
  GoogleIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/ui/icons";

const socialIcons = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  LinkedIn: LinkedInIcon,
  Google: GoogleIcon,
};

// Company, then one column per header-menu service group with its services.
const columns = [
  {
    title: "Company",
    links: [
      ["/about-us", "About Us"],
      ["/our-work", "Our Work"],
      ["/contact-us", "Contact Us"],
    ],
  },
  ...serviceCategories.map((c) => ({
    title: c.label,
    links: c.services.map(([, title, , href]) => [
      href ?? serviceHref(title),
      title,
    ]),
  })),
];

export default function Footer() {
  return (
    <footer className="contour-bg bg-charcoal px-4 pt-12 text-white md:px-[7vw] md:pt-16">
      <div className="relative z-10 mx-auto grid w-full max-w-[1260px] grid-cols-2 gap-x-4 gap-y-8 pb-8 md:grid-cols-[1.2fr_1fr_1fr] md:gap-[46px_38px] md:pb-[54px] lg:grid-cols-[1.2fr_.8fr_1fr_1fr_1fr_1fr] lg:gap-[38px]">
        <div className="col-span-full md:col-span-1 md:row-span-2 lg:row-span-1">
          <HomeLink aria-label={`${site.name} home`} className="mb-6 block w-fit">
            <Image
              src="/assets/images/shared/brand/logo-it-services-hobart.webp"
              alt="IT Services Hobart"
              width={168}
              height={80}
              className="h-auto w-[168px]"
            />
          </HomeLink>
          <h3 className="heading-label">Office</h3>
          <a
            href="https://maps.app.goo.gl/2VPFcyhDphEnrbUA8"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-5 flex items-start gap-2 text-base leading-[1.65] hover:text-orange lg:mb-3"
          >
            <MapPinIcon className="mt-[3px] size-5 shrink-0 text-orange" />
            111 Macquarie St, Hobart TAS 7000, Australia
          </a>
          <a
            href={site.phone.href}
            className="flex items-center gap-2 py-[11px] text-base leading-[1.65] hover:text-orange lg:mb-3 lg:py-0"
          >
            <Image
              src="/assets/icons/services/dialer.svg"
              alt="Mobile"
              width={20}
              height={20}
            />
            {site.phone.label}
          </a>
          <a
            href={site.landline.href}
            className="flex items-center gap-2 py-[11px] text-base leading-[1.65] hover:text-orange lg:mb-3 lg:py-0"
          >
            <Image
              src="/assets/icons/services/landline.svg"
              alt="Landline"
              width={20}
              height={20}
            />
            {site.landline.label}
          </a>
          <a
            href={site.email.href}
            className="flex items-center gap-2 py-[11px] text-base leading-[1.65] hover:text-orange lg:mb-3 lg:py-0"
          >
            <MailIcon className="size-5 shrink-0 text-orange" />
            {site.email.label}
          </a>
          <div className="mt-4 flex gap-3">
            {site.social.map(({ label, href }) => {
              const SocialIcon = socialIcons[label as keyof typeof socialIcons];
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${label}`}
                  className="grid size-10 place-items-center rounded-full border border-white/30 hover:border-orange hover:text-orange"
                >
                  <SocialIcon className="size-[18px]" />
                </a>
              );
            })}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            {/* Two lines tall from lg, so every column's links start on the same line. */}
            <h3 className="heading-label max-lg:mb-2 lg:min-h-[2lh]">
              {col.title}
            </h3>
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
          <HomeLink className="font-bold text-white hover:text-orange">{site.name}</HomeLink>. All
          Rights Reserved.
          <span aria-hidden="true" className="mx-2">·</span>
          <Link href="/privacy-policy" className="text-white hover:text-orange">Privacy Policy</Link>
        </p>
      </div>
    </footer>
  );
}
