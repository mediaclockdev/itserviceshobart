// Placeholder pages: the Mobile App Development layout with lorem ipsum copy, until real copy arrives.

import type { ServiceId } from "../services";
import { mobileAppDevelopment as base } from "./mobile-app-development";
import type { ServicePageContent } from "./types";

const short = "Lorem ipsum dolor sit amet";
const line = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.";
// Lists are keyed by their text, so each item needs a different phrase.
const words = ["Lorem Ipsum", "Dolor Sit", "Amet Consectetur", "Adipiscing Elit", "Sed Eiusmod", "Tempor Incididunt", "Labore Dolore", "Magna Aliqua"];
// Web stack for all the web and software pages, in place of the mobile one.
const webStack: ServicePageContent["stack"]["groups"] = [
  { title: "Front-End", icon: "layers", tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { title: "CMS", icon: "plug", tools: ["WordPress", "Headless CMS", "Sanity", "Strapi"] },
  { title: "eCommerce", icon: "microchip", tools: ["Shopify", "WooCommerce", "Stripe"] },
  { title: "Back-End", icon: "server", tools: ["Node.js", "Laravel", "Django", "PHP"] },
  { title: "Databases", icon: "database", tools: ["MySQL", "PostgreSQL", "MongoDB"] },
  { title: "Hosting", icon: "aws", tools: ["AWS", "Vercel", "Cloudflare", "Docker"] },
  { title: "Design", icon: "layers", tools: ["Figma", "Adobe XD", "Webflow"] },
  { title: "Integration", icon: "plug", tools: ["REST APIs", "GraphQL", "Google Analytics"] },
];
const title = (i: number) => words[i % words.length];
const sentence = (i: number) => `${title(i)} sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`;
const para =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

/** Same structure, images and icons as Mobile App Development; every bit of copy is lorem ipsum. */
export function loremServicePage(id: ServiceId, pageTitle: string, idPrefix: string): ServicePageContent {
  return {
    id,
    title: pageTitle,
    idPrefix,
    meta: { title: `${pageTitle} Hobart | IT Services Hobart`, description: line },
    hero: { ...base.hero, eyebrow: short, tagline: line, description: para },
    overview: { ...base.overview, eyebrow: short, title: pageTitle, description: para, reasons: base.overview.reasons.map((_, i) => ({ title: title(i), description: para })) },
    projects: base.projects,
    offerings: {
      ...base.offerings,
      title: short,
      description: line,
      items: base.offerings.items.map((item, i) => ({ ...item, title: title(i), paragraphs: [para, line], points: [title(i), title(i + 1), title(i + 2)] })),
    },
    services: { ...base.services, title: short, description: line, items: base.services.items.map((item, i) => ({ ...item, title: title(i), tags: ["Lorem", "Ipsum"], description: line })) },
    expectations: {
      ...base.expectations,
      title: short,
      description: line,
      scenarios: base.expectations.scenarios.map((_, i) => ({ title: sentence(i), description: para })),
      included: { title: short, items: base.expectations.included.items.map((_, i) => sentence(i)) },
    },
    capabilities: { ...base.capabilities, eyebrow: short, title: pageTitle, items: base.capabilities.items.map((_, i) => ({ title: title(i), description: line })) },
    process: { ...base.process, eyebrow: short, title: short, steps: base.process.steps.map((step, i) => ({ ...step, title: title(i), description: line })) },
    stack: { ...base.stack, description: line, groups: webStack },
    faqs: base.faqs.slice(0, 6).map((_, i) => ({ q: `${sentence(i).slice(0, -1)}?`, a: para })),
    enquiry: base.enquiry,
  };
}
