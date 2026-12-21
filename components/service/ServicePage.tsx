import EnquirySection from "@/components/sections/EnquirySection";
import WorkTogether from "@/components/sections/WorkTogether";
import { projects } from "@/content/projects";
import type { ServicePageContent } from "@/content/service-pages/types";
import { getService } from "@/content/services";
import ServiceCapabilities from "./ServiceCapabilities";
import ServiceExpectations from "./ServiceExpectations";
import ServiceFaq from "./ServiceFaq";
import ServiceHero from "./ServiceHero";
import ServiceOfferings from "./ServiceOfferings";
import ServiceOverview from "./ServiceOverview";
import ServiceProcess from "./ServiceProcess";
import ServiceProjects from "./ServiceProjects";
import ServiceServices from "./ServiceServices";
import ServiceStack from "./ServiceStack";

/** Layout shared by every service page. All copy comes from `content/service-pages`. */
export default function ServicePage({ content }: { content: ServicePageContent }) {
  const service = getService(content.id);
  const serviceProjects = projects.filter((project) => project.service === service.id);
  const hasProjects = serviceProjects.length > 0;
  // Section ids start with the service id. Next.js can keep several pages in the DOM, so they can't repeat.
  const ids = content.idPrefix ?? service.id;
  const offeringsId = `${ids}-services`;

  return (
    <>
      <ServiceHero service={service} title={content.title} idPrefix={ids} offeringsId={offeringsId} alignTop={content.id === "mobile-app-development"} {...content.hero} />
      <ServiceOfferings id={offeringsId} {...content.offerings} />
      <ServiceServices {...content.services} />
      {hasProjects && <ServiceProjects projects={serviceProjects} {...content.projects} />}
      <ServiceOverview curveFrom={hasProjects ? "dark" : "muted"} {...content.overview} />
      <ServiceCapabilities {...content.capabilities} />
      <ServiceProcess {...content.process} />
      <ServiceExpectations {...content.expectations} />
      <ServiceStack {...content.stack} />
      <ServiceFaq title="Frequently Asked Questions" description={content.faqDescription} faqs={content.faqs} />
      <WorkTogether id={`${ids}-cta`} {...content.cta} />
      <EnquirySection id={`${ids}-enquiry`} defaultPurpose={service.title} {...content.enquiry} />
    </>
  );
}
