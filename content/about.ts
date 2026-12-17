// About page content, from the designer's about-us.html.

import { getService } from "./services";
import { site } from "./site";
import type { ContentImage, Faq } from "./types";

// TODO: these are stand-ins. Once the design's about-us/1.jpg, 2.jpg and 3.jpg are supplied,
// save them in images/about/ and update each `src` and `alt`.
export const whyUs: { title: string; description: string; image: ContentImage }[] = [
  {
    title: "Experience that stays practical",
    description:
      "IT Services Hobart brings more than eight years of industry experience across website design, mobile app development, custom software and digital marketing.",
    image: {
      src: "/assets/images/shared/process/discovery-planning.webp",
      alt: "Team planning a project around a whiteboard",
    },
  },
  {
    title: "It all comes down to people",
    description:
      "Strong digital work depends on clear communication, shared priorities and a close understanding of how the client’s organisation operates.",
    image: {
      src: "/assets/images/shared/process/strategy-architecture.webp",
      alt: "People in a meeting discussing a project plan on a glass wall",
    },
  },
  {
    title: "Balanced thinking builds better solutions",
    description:
      "Useful technology needs more than development alone. Design, user experience, reliability, hosting, support and long-term maintenance must work together.",
    image: {
      src: "/assets/images/shared/process/design-development.webp",
      alt: "Two people working on app designs and code across several monitors",
    },
  },
];

export type Capability = { title: string; points: string[]; href?: string; image: ContentImage };

const web = getService("web-development");
const software = getService("software-development");
const mobile = getService("mobile-app-development");

// The design has no images here, so each capability uses its service's main image.
// Those that match one service also link to its page, once it has one.
export const capabilities: Capability[] = [
  {
    title: "Website & Web Applications",
    points: [
      "Website strategy and UX design",
      "Responsive frontend development",
      "Web application development",
      "CMS implementation and maintenance",
    ],
    href: web.href,
    image: web.image,
  },
  {
    title: "Software Development",
    points: [
      "Custom business software",
      "POS and CRM solutions",
      "Backend development and API integration",
      "Testing, deployment and ongoing support",
    ],
    href: software.href,
    image: software.image,
  },
  {
    title: "Mobile App Development",
    points: [
      "Android and iOS application development",
      "Product planning and interface design",
      "Application testing and launch support",
      "Updates and performance improvements",
    ],
    href: mobile.href,
    image: mobile.image,
  },
  {
    title: "Business Technology",
    points: [
      "Business email and hosting",
      "Onsite technical support",
      "Digital marketing and SEO",
      "Branding and digital presence",
    ],
    image: getService("business-email-hosting").image,
  },
];

export const aboutFaqs: Faq[] = [
  {
    q: "Why work with a local IT company in Hobart?",
    a: "A local team provides direct communication, practical knowledge of the Hobart business environment and accessible support. IT Services Hobart combines that local accountability with experience across websites, mobile apps, software, hosting and digital marketing.",
  },
  {
    q: "What services does IT Services Hobart provide?",
    a: "Services include business email and hosting, web development, custom software development, digital marketing, mobile app development and onsite technical support.",
  },
  {
    q: "Can you help improve an existing website, app or software system?",
    a: "Yes. Existing digital products can be reviewed for usability, performance, reliability, security and maintainability before improvements are prioritised into a practical delivery plan.",
  },
  {
    q: "How does a new project usually begin?",
    a: "The process begins with a discussion about the business, users, goals, current challenges, preferred timeline and budget. The project then moves through planning, design, development, testing, launch and ongoing support.",
  },
  {
    q: "How long does a mobile app project take?",
    // TODO: check with the client. This says 4–8 weeks, but the mobile app page says 3–4 months for a basic app.
    a: "A straightforward application may take around four to eight weeks, while advanced applications with custom integrations, multiple user roles or complex functionality can require several months.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. Ongoing support can include hosting, maintenance, backups, performance monitoring, updates, technical assistance and continuous improvements as the business evolves.",
  },
  {
    q: "How can we get started?",
    a: `Use the consultation or contact option on the website, call ${site.phone.label}, or email ${site.email.label} with a short description of the project and the team will respond to discuss the next step.`,
  },
];
