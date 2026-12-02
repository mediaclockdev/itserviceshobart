import type { Metadata } from "next";
import AboutFaq from "@/components/about/AboutFaq";
import AboutHero from "@/components/about/AboutHero";
import Capabilities from "@/components/about/Capabilities";
import Difference from "@/components/about/Difference";
import WhyUs from "@/components/about/WhyUs";
import ConsultationEnquiry from "@/components/sections/ConsultationEnquiry";
import WorkTogether from "@/components/sections/WorkTogether";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us | IT Services Hobart",
  description:
    "Discover what sets IT Services Hobart apart through local understanding, practical innovation and a commitment to dependable results.",
  path: "/about-us",
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Difference />
      <WhyUs />
      <Capabilities />
      <AboutFaq />
      <WorkTogether id="about-cta" />
      <ConsultationEnquiry id="about-enquiry" />
    </>
  );
}
