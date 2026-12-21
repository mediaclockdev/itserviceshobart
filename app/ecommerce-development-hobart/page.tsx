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
import ServiceServices from "@/components/service/ServiceServices";
import ServiceStack from "@/components/service/ServiceStack";
import JsonLd from "@/components/ui/JsonLd";
import { ecommerceDevelopment as content } from "@/content/service-pages/ecommerce-development";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

const path = "/ecommerce-development-hobart";
// Starts every section id, as Next.js can keep several pages in the DOM.
const ids = "ecommerce";

export const metadata: Metadata = pageMetadata({ ...content.meta, path });

/** A sub-page of Web Development, so it shares that service’s image. The copy doc has no projects section. */
export default function EcommerceDevelopmentPage() {
  const service = getService("web-development");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "eCommerce Development",
          description: content.meta.description,
          url: `${site.url}${path}`,
          provider: { "@id": `${site.url}/#business` },
          areaServed: { "@type": "State", name: "Tasmania" },
        }}
      />
      <ServiceHero
        service={service}
        purpose="eCommerce Development"
        idPrefix={ids}
        overlapped={false}
        offeringsId={`${ids}-why`}
        {...content.hero}
      />
      <TrustMarquee items={content.trust} />
      <ServiceServices id={`${ids}-why`} {...content.whyInvest} />
      <ServiceExpectations {...content.planning} />
      <ServiceProcess curveFrom="light" {...content.process} />
      <ServiceStack curveFrom="muted" {...content.stack} />
      <ServiceOverview curveFrom="dark" {...content.whyUs} />
      <ServiceCapabilities curveFrom="light" {...content.tasmanianBusinesses} />
      <Reviews googleBadges
        id={`${ids}-reviews`}
        title={content.reviewsTitle}
        curveFrom="dark"
      />
      <ServiceFaq
        curveFrom="muted"
        title={content.faqTitle}
        faqs={content.faqs}
      />
      <WorkTogether
        id={`${ids}-cta`}
        title={content.cta.title}
        description={content.cta.description}
        action={{ label: content.cta.label, href: `#${ids}-enquiry` }}
      />
      <EnquirySection
        id={`${ids}-enquiry`}
        defaultPurpose="eCommerce Development"
        {...content.enquiry}
      />
    </>
  );
}
