import type { Metadata } from "next";
import type { ServicePageContent } from "@/content/service-pages/types";
import { getService } from "@/content/services";
import { site } from "@/content/site";

const businessId = `${site.url}/#business`;
const region = { "@type": "State", name: "Tasmania" };

const socialImage = {
  url: "/assets/images/shared/brand/social-card.png",
  width: 1200,
  height: 630,
  alt: site.name,
};

/** Title, description, canonical URL and social preview. Every page needs these, and also needs adding to app/sitemap.ts. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    // A page's openGraph replaces the layout's, so each page needs all of these.
    openGraph: { type: "website", siteName: site.name, locale: "en_AU", title, description, url: path, images: [socialImage] },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}

/** Business details for search engines. Only include details the site also shows. */
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": businessId,
  name: site.name,
  url: site.url,
  logo: `${site.url}${socialImage.url}`,
  image: `${site.url}${socialImage.url}`,
  description: site.description,
  email: site.email.label,
  telephone: [site.phone.href, site.landline.href].map((href) => href.replace("tel:", "")),
  // TODO: add the street address and postcode if the client wants them public. They should match Google Business Profile.
  address: { "@type": "PostalAddress", addressLocality: "Hobart", addressRegion: "TAS", addressCountry: "AU" },
  areaServed: [{ "@type": "City", name: "Hobart" }, region],
  sameAs: site.social.map((s) => s.href),
};

export function serviceJsonLd({ id, meta }: ServicePageContent, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: getService(id).title,
    description: meta.description,
    url: `${site.url}${path}`,
    provider: { "@id": businessId },
    areaServed: region,
  };
}
