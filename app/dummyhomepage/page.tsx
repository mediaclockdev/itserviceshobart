import type { Metadata } from "next";
import Audience from "@/components/home/Audience";
import BlogInsights from "@/components/home/BlogInsights";
import Experience from "@/components/home/Experience";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Hero from "@/components/home/Hero";
import Reviews from "@/components/home/Reviews";
import Roadmap from "@/components/home/Roadmap";
import Services from "@/components/home/Services";
import ConsultationEnquiry from "@/components/sections/ConsultationEnquiry";
import WorkTogether from "@/components/sections/WorkTogether";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

/** Unlinked copy of the homepage for trying changes. Reachable only by URL and kept out of search. */
export const metadata: Metadata = { ...pageMetadata({ title: site.title, description: site.description, path: "/dummyhomepage" }), robots: { index: false, follow: false } };

export default function DummyHomePage() {
  return (
    <>
      <Hero logos />
      <Experience overlap={false} />
      <Services />
      <FeaturedProjects logos={false} />
      <Roadmap />
      <Reviews title="What Our Clients Say" />
      <Audience />
      <BlogInsights />
      <WorkTogether id="contact-cta" />
      <ConsultationEnquiry id="home-enquiry" />
    </>
  );
}
