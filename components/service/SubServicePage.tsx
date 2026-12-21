import Reviews from "@/components/home/Reviews";
import EnquirySection from "@/components/sections/EnquirySection";
import TrustMarquee from "@/components/sections/TrustMarquee";
import WorkTogether from "@/components/sections/WorkTogether";
import JsonLd from "@/components/ui/JsonLd";
import type { SubServicePageContent } from "@/content/service-pages/types";
import { getService, type ServiceId } from "@/content/services";
import { site } from "@/content/site";
import ServiceCapabilities from "./ServiceCapabilities";
import ServiceExpectations from "./ServiceExpectations";
import ServiceFaq from "./ServiceFaq";
import ServiceHero from "./ServiceHero";
import ServiceOverview from "./ServiceOverview";
import ServiceProcess from "./ServiceProcess";
import ServiceServices from "./ServiceServices";
import ServiceStack from "./ServiceStack";

/**
 * Layout for a sub-page with no projects of its own. It shares the parent service's image and form option.
 * `ids` starts every section id, as Next.js can keep several pages in the DOM.
 */
export default function SubServicePage({ content, parent, path, ids }: { content: SubServicePageContent; parent: ServiceId; path: string; ids: string }) {
  const service = getService(parent);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: content.name,
          description: content.meta.description,
          url: `${site.url}${path}`,
          provider: { "@id": `${site.url}/#business` },
          areaServed: { "@type": "State", name: "Tasmania" },
        }}
      />
      <ServiceHero service={service} purpose={content.name} idPrefix={ids} overlapped={false} offeringsId={`${ids}-why`} {...content.hero} />
      <TrustMarquee items={content.trust} />
      <ServiceServices id={`${ids}-why`} {...content.why} />
      <ServiceExpectations {...content.planning} />
      <ServiceStack curveFrom="light" {...content.stack} />
      <ServiceProcess {...content.process} />
      <ServiceOverview curveFrom="muted" {...content.whyUs} />
      <ServiceCapabilities curveFrom="light" {...content.industries} />
      <Reviews googleBadges id={`${ids}-reviews`} title="What Our Clients Say" curveFrom="dark" />
      <ServiceFaq curveFrom="muted" title="Frequently Asked Questions" description={content.faqDescription} faqs={content.faqs} />
      <WorkTogether
        id={`${ids}-cta`}
        title={content.cta.title}
        description={content.cta.description}
        action={{ label: content.cta.label, href: `#${ids}-enquiry` }}
      />
      <EnquirySection id={`${ids}-enquiry`} defaultPurpose={content.name} {...content.enquiry} />
    </>
  );
}
