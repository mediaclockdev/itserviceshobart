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

export const metadata: Metadata = pageMetadata({ title: site.title, description: site.description, path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <Experience />
      <Services />
      <FeaturedProjects />
      <Roadmap />
      <Reviews googleBadges title="What Our Clients Say" />
      <Audience />
      <BlogInsights aligned />
      <WorkTogether id="contact-cta" />
      <ConsultationEnquiry id="home-enquiry" />
    </>
  );
}
