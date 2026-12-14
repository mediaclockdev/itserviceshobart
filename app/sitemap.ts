import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";

/** Service pages are added automatically once they have an `href`. Add any other new pages to `pages`. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/about-us",
    "/contact-us",
    "/cross-platform-app-development-hobart",
    "/ios-app-development-hobart",
    "/android-app-development-hobart",
    "/seo-services-hobart",
    "/performance-marketing-hobart",
    "/social-media-marketing-hobart",
    "/ecommerce-development-hobart",
    "/business-email-solutions-hobart",
    "/web-hosting-services-hobart",
    "/domain-registration-hobart",
  ];
  const servicePages = services.flatMap((service) => service.href ?? []);
  return [...pages, ...servicePages].map((path) => ({
    url: new URL(path, site.url).href,
  }));
}
