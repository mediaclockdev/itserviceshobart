// The six core services. Used by the Home and About pages, menu, footer, service pages and enquiry form.

import type { ContentImage } from "./types";

export type ServiceId =
  | "web-development"
  | "mobile-app-development"
  | "digital-marketing"
  | "software-development"
  | "business-email-hosting"
  | "onsite-technical-support";

export type Service = {
  id: ServiceId;
  /** Set this once the service has its own page. The menu, footer and Home page then link to it. */
  href?: string;
  title: string;
  description: string;
  image: ContentImage;
  /** Shown instead of `image` below md, for a crop that suits phones. */
  mobileImage?: ContentImage;
};

export const services: Service[] = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Fast, reliable and scalable websites designed around your goals and customers, built to rank well, convert visitors and support long-term business growth.",
    image: {
      src: "/assets/images/services/web-development/cover.webp",
      alt: "Web Development service shown on a laptop with interface, code and analytics visuals",
    },
    mobileImage: {
      src: "/assets/images/services/web-development/cover-mobile.webp",
      alt: "Web Development service shown on a laptop with interface, code and analytics visuals",
    },
  },
  {
    id: "mobile-app-development",
    href: "/mobile-app-development-hobart",
    title: "Mobile App Development",
    description:
      "Purpose-built Android and iOS apps that turn useful ideas into intuitive customer and business experiences, from first prototype through to launch and support.",
    image: {
      src: "/assets/images/services/mobile-app-development/cover.webp",
      alt: "Mobile App Development project dashboard displayed on a smartphone",
    },
    mobileImage: {
      src: "/assets/images/services/mobile-app-development/cover-mobile.webp",
      alt: "Mobile App Development project dashboard displayed on a smartphone",
    },
  },
  {
    id: "digital-marketing",
    href: "/digital-marketing-hobart",
    title: "Digital Marketing",
    description:
      "Focused campaigns, search visibility and content strategies that help local customers discover your business, trust your brand and choose you first.",
    image: {
      src: "/assets/images/services/digital-marketing/cover.webp",
      alt: "Digital Marketing website shown on a desktop monitor and smartphone",
    },
    mobileImage: {
      src: "/assets/images/services/digital-marketing/cover-mobile.webp",
      alt: "Digital Marketing website shown on a desktop monitor and smartphone",
    },
  },
  {
    id: "software-development",
    title: "Software Development",
    description:
      "Custom-built software, dashboards and integrations shaped around how your team works, designed to cut manual effort, scale with demand and stay dependable.",
    image: {
      src: "/assets/images/services/software-development/cover.webp",
      alt: "Software Development project shown on a laptop with code editor and business dashboard",
    },
    mobileImage: {
      src: "/assets/images/services/software-development/cover-mobile.webp",
      alt: "Software Development project shown on a laptop with code editor and business dashboard",
    },
  },
  {
    id: "business-email-hosting",
    title: "Business Email & Hosting",
    description:
      "Professional email, secure hosting and dependable infrastructure, configured and managed for you so your business stays connected, credible and always available.",
    image: {
      src: "/assets/images/services/business-email-hosting/cover.webp",
      alt: "Business Email and Hosting website shown on a laptop",
    },
    mobileImage: {
      src: "/assets/images/services/business-email-hosting/cover-mobile.webp",
      alt: "Business Email and Hosting website shown on a laptop",
    },
  },
  {
    id: "onsite-technical-support",
    title: "Onsite Technical Support",
    description:
      "Responsive technical assistance delivered at your Hobart workplace to resolve issues quickly, maintain your systems and keep everyday operations running reliably.",
    image: {
      src: "/assets/images/services/onsite-technical-support/cover.webp",
      alt: "Onsite Technical Support website shown on a laptop",
    },
    mobileImage: {
      src: "/assets/images/services/onsite-technical-support/cover-mobile.webp",
      alt: "Onsite Technical Support website shown on a laptop",
    },
  },
];

export function getService(id: ServiceId): Service {
  const service = services.find((s) => s.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return service;
}

/** Link for a service title. Falls back to the Home page's services section if it has no page yet. */
export function serviceHref(title: string): string {
  return services.find((s) => s.title === title)?.href ?? "/#services";
}
