// TODO: replace the lorem ipsum with the client's copy. Headings are final.

import type { Faq } from "../types";
import type { ServicePageContent } from "./types";

type Page = ServicePageContent;

const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
const loremShort = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.";

export const crossPlatformAppDevelopment = {
  meta: {
    title: "Cross-Platform App Development Hobart | IT Services Hobart",
    description:
      "Cross-platform app development in Hobart. One app for iPhone and Android, built and supported by a local Tasmanian team.",
  },

  hero: {
    title: "Cross-Platform App Development in Hobart: One App, Every Phone",
    eyebrow: "Lorem ipsum dolor sit amet",
    tagline: "Lorem ipsum dolor sit amet consectetur",
    description: lorem,
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  } satisfies Page["hero"] & { title: string },

  trust: [
    "Hobart-based team",
    "Operating in Tasmania since 2018",
    "8+ years of IT experience",
    "iOS and Android",
    "Local, in-person support",
  ],

  whyCrossPlatform: {
    title: "Why Choose Cross-Platform for Your App?",
    description: loremShort,
    items: [
      { title: "Lorem Ipsum Dolor", icon: "rocket", tags: ["Lorem", "Ipsum"], description: loremShort },
      { title: "Consectetur Adipiscing", icon: "refresh", tags: ["Dolor", "Sit"], description: loremShort },
      { title: "Sed Do Eiusmod", icon: "plug", tags: ["Amet", "Elit"], description: loremShort },
      { title: "Tempor Incididunt", icon: "bolt", tags: ["Sed", "Tempor"], description: loremShort },
      { title: "Ut Labore Et Dolore", icon: "upload", tags: ["Labore", "Magna"], description: loremShort },
      { title: "Magna Aliqua", icon: "search", tags: ["Ut", "Enim"], description: loremShort },
    ],
  } satisfies Page["services"],

  planning: {
    title: "Planning Before Code:",
    description: "How We Protect Your Budget",
    scenarios: [
      { title: "Lorem ipsum dolor sit amet", description: lorem },
      { title: "Consectetur adipiscing elit sed do", description: lorem },
      { title: "Eiusmod tempor incididunt ut labore", description: lorem },
      { title: "Et dolore magna aliqua ut enim", description: lorem },
      { title: "Ad minim veniam quis nostrud", description: lorem },
    ],
    included: {
      title: "Lorem ipsum dolor sit",
      items: [
        "Lorem ipsum dolor sit amet",
        "Consectetur adipiscing elit",
        "Sed do eiusmod tempor",
        "Incididunt ut labore et dolore",
        "Magna aliqua ut enim",
        "Ad minim veniam quis",
      ],
    },
  } satisfies Page["expectations"],

  projects: {
    eyebrow: "Lorem Ipsum",
    title: "Apps We Have Built",
  } satisfies Page["projects"],

  stack: {
    eyebrow: "Lorem Ipsum",
    title: "Our Cross-Platform Technology Stack",
    description: loremShort,
    groups: [
      { title: "Cross-Platform", icon: "layers", tools: ["Lorem", "Ipsum", "Dolor"] },
      { title: "Android", icon: "android", tools: ["Lorem", "Ipsum", "Dolor"] },
      { title: "iOS", icon: "apple", tools: ["Lorem", "Ipsum", "Dolor"] },
      { title: "Back-End", icon: "server", tools: ["Lorem", "Ipsum", "Dolor"] },
      { title: "Databases", icon: "database", tools: ["Lorem", "Ipsum", "Dolor"] },
      { title: "Deployment", icon: "aws", tools: ["Lorem", "Ipsum", "Dolor"] },
      { title: "Integration", icon: "plug", tools: ["Lorem", "Ipsum", "Dolor"] },
      { title: "IoT", icon: "microchip", tools: ["Lorem", "Ipsum", "Dolor"] },
    ],
  } satisfies Page["stack"],

  process: {
    eyebrow: "Lorem Ipsum",
    title: "Our 6-Step Process",
    steps: [
      { title: "Lorem Ipsum", description: lorem, image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" } },
      { title: "Dolor Sit Amet", description: lorem, image: { src: "/assets/images/shared/process/strategy-architecture.jpg", alt: "Team mapping out an app's structure" } },
      { title: "Consectetur Adipiscing", description: lorem, image: { src: "/assets/images/shared/blog/app-development-customer-engagement.png", alt: "Designer arranging mobile app wireframes on a glass wall" } },
      { title: "Sed Do Eiusmod", description: lorem, image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people working on app designs and code across several monitors" } },
      { title: "Tempor Incididunt", description: lorem, image: { src: "/assets/images/shared/process/testing-quality-assurance.jpg", alt: "Developer reviewing test results across several monitors" } },
      { title: "Ut Labore Et Dolore", description: lorem, image: { src: "/assets/images/shared/process/launch-support-maintenance.jpg", alt: "Team supporting an app after launch" } },
    ],
  } satisfies Page["process"],

  tasmanianBusinesses: {
    eyebrow: "Lorem Ipsum",
    title: "Apps for Tasmanian Businesses",
    items: [
      { title: "Lorem Ipsum", description: loremShort },
      { title: "Dolor Sit Amet", description: loremShort },
      { title: "Consectetur", description: loremShort },
      { title: "Adipiscing Elit", description: loremShort },
      { title: "Sed Do Eiusmod", description: loremShort },
      { title: "Tempor Incididunt", description: loremShort },
    ],
  } satisfies Page["capabilities"],

  whyUs: {
    eyebrow: "Lorem Ipsum",
    title: "Why Hobart Businesses Choose Us",
    description: loremShort,
    image: {
      src: "/assets/images/shared/stats/hobart-waterfront.webp",
      alt: "Hobart waterfront",
    },
    reasons: [
      { title: "Lorem Ipsum Dolor", description: lorem },
      { title: "Consectetur Adipiscing", description: lorem },
      { title: "Sed Do Eiusmod", description: lorem },
    ],
  } satisfies Page["overview"],

  reviewsTitle: "What Our Clients Say",

  faqs: [
    { q: "Lorem ipsum dolor sit amet?", a: lorem },
    { q: "Consectetur adipiscing elit sed do?", a: lorem },
    { q: "Eiusmod tempor incididunt ut labore?", a: lorem },
    { q: "Et dolore magna aliqua ut enim?", a: lorem },
    { q: "Ad minim veniam quis nostrud?", a: lorem },
  ] satisfies Faq[],

  cta: {
    title: "Ready to Build Your App?",
    description:
      "Tell us your idea and we’ll give you honest advice on the best way to bring it to life, on both iPhone and Android.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let’s Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  } satisfies Page["enquiry"],
};
