// Home page content. Section components read from here, so copy and image
// changes don't need component changes.

import type { ContentImage } from "./types";

export type RoadmapStep = {
  title: string;
  description: string;
  image: ContentImage;
};

export const roadmap: RoadmapStep[] = [
  {
    title: "Discovery & Planning",
    description:
      "We define your goals, users, requirements, priorities, scope and success measures before the project begins.",
    image: {
      src: "/assets/images/shared/process/discovery-planning.webp",
      alt: "Discovery and Planning workshop defining users, requirements, priorities, scope and success measures",
    },
  },
  {
    title: "Strategy & Architecture",
    description:
      "We plan the user journeys, information structure, technology, integrations, hosting and realistic delivery milestones.",
    image: {
      src: "/assets/images/shared/process/strategy-architecture.webp",
      alt: "Strategy and Architecture workshop mapping user journeys, technology integrations and delivery milestones",
    },
  },
  {
    title: "Design & Development",
    description:
      "We create the user experience and interface, then build the approved solution through staged, responsive development.",
    image: {
      src: "/assets/images/shared/process/design-development.webp",
      alt: "Design and Development workspace showing responsive interface flows, wireframes and implementation code",
    },
  },
  {
    title: "Testing & Quality Assurance",
    description:
      "We test functionality, responsiveness, accessibility, performance, security, integrations and the key user journeys.",
    image: {
      src: "/assets/images/shared/process/testing-quality-assurance.webp",
      alt: "Testing and Quality Assurance workspace with automated testing, code review and monitoring dashboards",
    },
  },
  {
    title: "Launch, Support & Maintenance",
    description:
      "We deploy the solution, monitor the live environment and provide updates, backups, maintenance and ongoing improvements.",
    image: {
      src: "/assets/images/shared/process/launch-support-maintenance.webp",
      alt: "Launch and ongoing support workspace reviewing a live digital solution across screens",
    },
  },
];

/** `placeholder` marks a sample card; it shows a badge and "Example only". `image` is an optional client photo. */
export const reviews: {
  name: string;
  date?: string;
  /** The date isn't the real one, so it is hidden on cards with Google badges. Remove once corrected. */
  sampleDate?: boolean;
  text: string;
  image?: string;
  placeholder?: boolean;
}[] = [
  {
    name: "Chris Drury",
    date: "5 Jun 2026",
    text: "Neil produced the perfect website for our small business. The layout was simple, clear, attractive and logical. There was good communication throughout the...",
  },
  {
    name: "Sudip Wagle",
    date: "14 Mar 2025",
    sampleDate: true,
    text: "IT Services Hobart developed a mobile application for our business. The people are great, with amazing skills in mobile application development and website design. Communication is always refreshing, and delivery has always exceeded our expectations.",
  },
  {
    name: "Oliver Smith",
    date: "22 Jul 2025",
    sampleDate: true,
    text: "Had a great experience with IT Service Hobart! The team was professional, friendly, and knowledgeable. They understood our requirements, provided clear guidance, and delivered excellent service. Highly recommended for reliable IT support and digital solutions!",
  },
  {
    name: "Liam Cooper",
    date: "9 Oct 2025",
    sampleDate: true,
    text: "the team was professional, knowledgeable, and always ready to help. They understood our requirements, provided effective solutions, and ensured everything was handled smoothly. Excellent customer service and reliable IT support. Highly recommended!",
  },
  {
    name: "Noah Jones",
    date: "11 Dec 2025",
    sampleDate: true,
    text: "IT Service Hobart has been fantastic to work with. Their prompt response, attention to detail, and practical approach made the entire experience stress-free. It’s great to work with a team that genuinely cares about delivering quality service and keeping things running efficiently. Would definitely recommend them to anyone looking for dependable services!",
  },
  {
    name: "Jack Smith",
    date: "18 Feb 2026",
    sampleDate: true,
    text: "We had a great experience with IT Services Hobart. The team was professional, approachable and took the time to understand our requirements. Their clear communication and willingness to listen to feedback made the entire process smooth and straightforward. Highly recommend them to businesses looking for reliable IT and digital services.",
  },
  {
    name: "Archer Fletcher",
    date: "27 Aug 2026",
    sampleDate: true,
    text: "Wonderful experience working with IT Services Hobart. The team was friendly, responsive and genuinely attentive to our business needs. Their clear guidance and excellent customer service made the entire process hassle-free. Highly recommended!",
  },
];

export type Audience = { title: string; tagline: string; image?: ContentImage };

// Photos reused from elsewhere on the site until audience-specific ones are supplied.
export const audiences: Audience[] = [
  {
    title: "Startups & New Ventures",
    tagline: "Start with a practical foundation",
    image: {
      src: "/assets/images/shared/process/discovery-planning.webp",
      alt: "Team planning a project around a whiteboard",
    },
  },
  {
    title: "Local Small Businesses",
    tagline: "Make everyday technology easier",
    image: {
      src: "/assets/images/shared/blog/mobile-app-benefits-hobart.webp",
      alt: "Customer using a mobile app in a Hobart cafe",
    },
  },
  {
    title: "Growing Service Teams",
    tagline: "Replace manual work with connected systems",
    image: {
      src: "/assets/images/shared/process/design-development.webp",
      alt: "Two people working on app designs and code across several monitors",
    },
  },
  {
    title: "Established Organisations",
    tagline: "Modernise without disrupting operations",
    image: {
      src: "/assets/images/shared/process/strategy-architecture.webp",
      alt: "Team mapping out a system's structure",
    },
  },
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
    title:
      "5 Key Benefits of Mobile App Development in Hobart for Local Businesses",
    excerpt:
      "How a practical mobile application can improve customer access, repeat engagement and day-to-day service delivery for Hobart businesses.",
    date: "2026-11-18",
    href: "/#blog-insights",
    image: {
      src: "/assets/images/shared/blog/mobile-app-benefits-hobart.webp",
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
      src: "/assets/images/shared/blog/web-application-development-hobart.webp",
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
      src: "/assets/images/shared/blog/app-development-customer-engagement.webp",
      alt: "UX designer mapping mobile application flows on a glass wall",
    },
  },
];

// Client logos for the "Trusted by businesses we have worked with" strip under "Let's work together".
// Save each logo in public/assets/images/shared/clients/ and add it below, e.g.
//   { src: "/assets/images/shared/clients/elite-contracting.png", alt: "Elite Contracting Tasmania" },
// The strip is hidden while this list is empty.
export const clientLogos: ContentImage[] = [
  { src: "/assets/images/shared/clients/elite.png", alt: "Elite Contracting Tasmania" },
  { src: "/assets/images/shared/clients/awdw.png", alt: "AWDW Solutions" },
  { src: "/assets/images/shared/clients/nail-nook.png", alt: "Nail Nook" },
  { src: "/assets/images/shared/clients/hobart.png", alt: "Hobart Appliance Rentals" },
];
