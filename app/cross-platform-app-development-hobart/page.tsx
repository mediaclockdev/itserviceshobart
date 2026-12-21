import type { Metadata } from "next";
import EnquirySection from "@/components/sections/EnquirySection";
import TrustMarquee from "@/components/sections/TrustMarquee";
import WorkTogether from "@/components/sections/WorkTogether";
import Reviews from "@/components/home/Reviews";
import ServiceCapabilities from "@/components/service/ServiceCapabilities";
import ServiceExpectations from "@/components/service/ServiceExpectations";
import ServiceFaq from "@/components/service/ServiceFaq";
import ServiceHero from "@/components/service/ServiceHero";
import ServiceOverview from "@/components/service/ServiceOverview";
import ServiceProcess from "@/components/service/ServiceProcess";
import ServiceProjects from "@/components/service/ServiceProjects";
import ServiceServices from "@/components/service/ServiceServices";
import ServiceStack from "@/components/service/ServiceStack";
import JsonLd from "@/components/ui/JsonLd";
import { projects } from "@/content/projects";
import { crossPlatformAppDevelopment as content } from "@/content/service-pages/cross-platform-app-development";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

const path = "/cross-platform-app-development-hobart";
// Starts every section id, as Next.js can keep several pages in the DOM.
const ids = "cross-platform";

export const metadata: Metadata = pageMetadata({ ...content.meta, path });

/** A sub-page of Mobile App Development, so it shares that service's image, projects and form option. */
export default function CrossPlatformAppDevelopmentPage() {
  const service = getService("mobile-app-development");
  const serviceProjects = projects.filter((project) => project.service === service.id);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Cross-Platform App Development",
          description: content.meta.description,
          url: `${site.url}${path}`,
          provider: { "@id": `${site.url}/#business` },
          areaServed: { "@type": "State", name: "Tasmania" },
        }}
      />
      <ServiceHero service={service} purpose="Cross-Platform App Development" idPrefix={ids} overlapped={false} offeringsId={`${ids}-why`} {...content.hero} />
      <TrustMarquee items={content.trust} />
      <ServiceServices id={`${ids}-why`} {...content.whyCrossPlatform} />
      <ServiceExpectations {...content.planning} />
      <ServiceProjects curveFrom="light" projects={serviceProjects} {...content.projects} />
      <ServiceProcess {...content.process} />
      <ServiceStack curveFrom="muted" {...content.stack} />
      <ServiceOverview curveFrom="dark" {...content.whyUs} />
      <ServiceCapabilities curveFrom="light" {...content.tasmanianBusinesses} />
      <Reviews googleBadges id={`${ids}-reviews`} title={content.reviewsTitle} curveFrom="dark" />
      <ServiceFaq curveFrom="muted" title="Frequently Asked Questions" faqs={content.faqs} />
      <WorkTogether
        id={`${ids}-cta`}
        title={content.cta.title}
        description={content.cta.description}
        action={{ label: content.cta.label, href: `#${ids}-enquiry` }}
      />
      <EnquirySection id={`${ids}-enquiry`} defaultPurpose="Cross-Platform App Development" {...content.enquiry} />
    </>
  );
}
