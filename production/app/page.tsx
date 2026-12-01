import Audience from "@/components/home/Audience";
import BlogInsights from "@/components/home/BlogInsights";
import Experience from "@/components/home/Experience";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Hero from "@/components/home/Hero";
import HomeEnquiry from "@/components/home/HomeEnquiry";
import Reviews from "@/components/home/Reviews";
import Roadmap from "@/components/home/Roadmap";
import Services from "@/components/home/Services";
import WorkTogether from "@/components/sections/WorkTogether";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Experience />
      <Services />
      <FeaturedProjects />
      <Roadmap />
      <Reviews />
      <Audience />
      <BlogInsights />
      <WorkTogether id="contact-cta" />
      <HomeEnquiry />
    </>
  );
}
