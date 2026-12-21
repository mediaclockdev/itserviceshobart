// Placeholder pages: the SEO sub-page layout with lorem ipsum copy, until real copy arrives.

import { seoServices } from "./seo-services";
import type { SubServicePageContent } from "./types";

const short = "Lorem ipsum dolor sit amet";
const line = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.";
// Lists are keyed by their text, so each item needs a different phrase.
const words = ["Lorem Ipsum", "Dolor Sit", "Amet Consectetur", "Adipiscing Elit", "Sed Eiusmod", "Tempor Incididunt", "Labore Dolore", "Magna Aliqua"];
const title = (i: number) => words[i % words.length];
const sentence = (i: number) => `${title(i)} sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`;
const para =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

/** Same structure, images and icons as the SEO sub-page; every bit of copy is lorem ipsum. */
export function loremSubServicePage(name: string): SubServicePageContent {
  const b = seoServices;
  return {
    name,
    meta: { title: `${name} Hobart | IT Services Hobart`, description: line },
    hero: { ...b.hero, title: name, tagline: line },
    trust: words.slice(0, 5),
    why: { title: short, description: line, items: b.why.items.map((item, i) => ({ ...item, title: title(i), tags: ["Lorem", "Ipsum"], description: line })) },
    planning: {
      title: short,
      description: line,
      scenarios: b.planning.scenarios.map((s, i) => ({ title: title(i), label: short, heading: sentence(i).slice(0, -1), description: para })),
      included: { title: short, items: b.planning.included.items.map((_, i) => sentence(i)) },
    },
    stack: { ...b.stack, title: short, description: line },
    process: { ...b.process, title: short, steps: b.process.steps.map((step, i) => ({ ...step, title: title(i), description: line })) },
    industries: { title: short, items: b.industries.items.map((_, i) => ({ title: title(i), description: line })) },
    whyUs: { ...b.whyUs, title: short, description: line, reasons: b.whyUs.reasons.map((_, i) => ({ title: title(i), description: para })) },
    faqs: b.faqs.map((_, i) => ({ q: `${sentence(i).slice(0, -1)}?`, a: para })),
    cta: { title: short, description: line, label: "Lorem Ipsum" },
    enquiry: b.enquiry,
  };
}
