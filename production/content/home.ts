// Home page content. Section components read from here, so copy and image
// changes don't need component changes.

import type { ContentImage } from "./types";

export const stats: { label: string; value: string; image: ContentImage }[] = [
  {
    label: "Years of Industry Experience",
    value: "8+",
    image: { src: "/assets/images/home/stats/industry-experience.webp", alt: "IT professional working at computer monitors" },
  },
  {
    label: "Core Technology Services",
    value: "6",
    image: { src: "/assets/images/home/stats/technology-services.webp", alt: "Business technology devices on an office desk" },
  },
  {
    label: "Founded in Hobart",
    value: "2018",
    image: { src: "/assets/images/home/stats/founded-2018.webp", alt: "Glass plaque displaying 2018" },
  },
  {
    label: "Local Focus",
    value: "Hobart",
    image: { src: "/assets/images/home/stats/hobart-waterfront.webp", alt: "Hobart waterfront and kunanyi / Mount Wellington" },
  },
];

export type RoadmapStep = { title: string; description: string; image: ContentImage };

export const roadmap: RoadmapStep[] = [
  {
    title: "Discovery & Planning",
    description:
      "We define your goals, users, requirements, priorities, scope and success measures before the project begins.",
    image: {
      src: "/assets/images/shared/process/discovery-planning.jpg",
      alt: "Discovery and Planning workshop defining users, requirements, priorities, scope and success measures",
    },
  },
  {
    title: "Strategy & Architecture",
    description:
      "We plan the user journeys, information structure, technology, integrations, hosting and realistic delivery milestones.",
    image: {
      src: "/assets/images/shared/process/strategy-architecture.jpg",
      alt: "Strategy and Architecture workshop mapping user journeys, technology integrations and delivery milestones",
    },
  },
  {
    title: "Design & Development",
    description:
      "We create the user experience and interface, then build the approved solution through staged, responsive development.",
    image: {
      src: "/assets/images/shared/process/design-development.jpg",
      alt: "Design and Development workspace showing responsive interface flows, wireframes and implementation code",
    },
  },
  {
    title: "Testing & Quality Assurance",
    description:
      "We test functionality, responsiveness, accessibility, performance, security, integrations and the key user journeys.",
    image: {
      src: "/assets/images/shared/process/testing-quality-assurance.jpg",
      alt: "Testing and Quality Assurance workspace with automated testing, code review and monitoring dashboards",
    },
  },
  {
    title: "Launch, Support & Maintenance",
    description:
      "We deploy the solution, monitor the live environment and provide updates, backups, maintenance and ongoing improvements.",
    image: {
      src: "/assets/images/shared/process/launch-support-maintenance.jpg",
      alt: "Launch and ongoing support workspace reviewing a live digital solution across screens",
    },
  },
];

// TODO: the design also uses review-01.png, review-02.png and review-03.png.
// Once supplied, save them in images/home/reviews/ and add them here. Put the review text in `alt`.
export const reviews: ContentImage[] = [
  {
    src: "/assets/images/home/reviews/chris-drury.png",
    alt: "Five-star Google review from Chris Drury: Neil produced the perfect website for our small business. The layout was simple, clear, attractive and logical.",
  },
];

export type Audience = { title: string; tagline: string; image?: ContentImage };

// TODO: once supplied, save the photos in images/home/audience/ and add an `image` to
// each entry. Expected files, without the design's "audience-" prefix:
// startups-new-ventures.jpg, local-small-businesses.jpg,
// growing-service-teams.jpg, established-organisations.jpg
// Entries without an image show a brand gradient.
export const audiences: Audience[] = [
  { title: "Startups & New Ventures", tagline: "Start with a practical foundation" },
  { title: "Local Small Businesses", tagline: "Make everyday technology easier" },
  { title: "Growing Service Teams", tagline: "Replace manual work with connected systems" },
  { title: "Established Organisations", tagline: "Modernise without disrupting operations" },
];

// TODO: replace the placeholder `href`s when the blog pages exist.
export const posts: {
  category: string;
  title: string;
  excerpt: string;
  date: string;
  href: string;
  image: ContentImage;
}[] = [
  {
    category: "Mobile App Development",
    title: "5 Key Benefits of Mobile App Development in Hobart for Local Businesses",
    excerpt:
      "How a practical mobile application can improve customer access, repeat engagement and day-to-day service delivery for Hobart businesses.",
    date: "2026-11-18",
    href: "/#blog-insights",
    image: {
      src: "/assets/images/shared/blog/mobile-app-benefits-hobart.png",
      alt: "Mobile application used inside a waterfront cafe",
    },
  },
  {
    category: "Web Application",
    title: "Why Web Application Development in Hobart Is a Game-Changer",
    excerpt:
      "A closer look at how purpose-built web applications reduce manual work, connect teams and give growing businesses clearer operational visibility.",
    date: "2026-11-12",
    href: "/#blog-insights",
    image: {
      src: "/assets/images/shared/blog/web-application-development-hobart.png",
      alt: "Collaborative review of a responsive Hobart digital product",
    },
  },
  {
    category: "App Development",
    title: "How App Development in Hobart Drives Customer Engagement",
    excerpt:
      "Useful ways local organisations can use booking, account, notification and loyalty features to create more convenient customer experiences.",
    date: "2026-11-05",
    href: "/#blog-insights",
    image: {
      src: "/assets/images/shared/blog/app-development-customer-engagement.png",
      alt: "UX designer mapping mobile application flows on a glass wall",
    },
  },
];

// TODO: once supplied, save client-logo-01.png to client-logo-04.png in
// images/shared/clients/ and add them here, with the client's name as `alt`. The logo strip is hidden while this is empty.
export const clientLogos: ContentImage[] = [];
