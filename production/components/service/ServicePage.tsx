import EnquirySection from "@/components/sections/EnquirySection";
import WorkTogether from "@/components/sections/WorkTogether";
import { projects } from "@/content/projects";
import type { ServicePageContent } from "@/content/service-pages/types";
import { getService } from "@/content/services";
import ServiceFaq from "./ServiceFaq";
import ServiceHero from "./ServiceHero";
import ServiceOfferings from "./ServiceOfferings";
import ServiceOverview from "./ServiceOverview";
import ServiceProcess from "./ServiceProcess";
import ServiceProjects from "./ServiceProjects";
import ServiceStack from "./ServiceStack";

/** Layout shared by every service page. All copy comes from `content/service-pages`. */
export default function ServicePage({ content }: { content: ServicePageContent }) {
  const service = getService(content.id);
  const serviceProjects = projects.filter((project) => project.service === service.id);
  const hasProjects = serviceProjects.length > 0;
  // Section ids start with the service id. Next.js can keep several pages in the DOM, so they can't repeat.
  const offeringsId = `${service.id}-services`;

  return (
    <>
      <ServiceHero service={service} offeringsId={offeringsId} {...content.hero} />
      <ServiceOverview {...content.overview} />
      {hasProjects && <ServiceProjects projects={serviceProjects} {...content.projects} />}
      <ServiceOfferings id={offeringsId} curveFrom={hasProjects ? "dark" : undefined} {...content.offerings} />
      <ServiceProcess {...content.process} />
      <ServiceStack {...content.stack} />
      <ServiceFaq faqs={content.faqs} />
      <WorkTogether id={`${service.id}-cta`} />
      <EnquirySection id={`${service.id}-enquiry`} defaultPurpose={service.title} {...content.enquiry} />
    </>
  );
}
