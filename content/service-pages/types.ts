import type { ServiceIconName } from "@/components/service/ServiceServices";
import type { StackIconName } from "@/components/service/StackIcon";
import type { ServiceId } from "../services";
import type { ContentImage, Faq } from "../types";

type SectionIntro = { eyebrow?: string; title: string; description?: string };

type FormCopy = { title: string; description: string; submitLabel: string };

/** Everything a service page shows. `components/service/ServicePage` renders it. */
export type ServicePageContent = {
  /** Sets the page heading, the service picked in the forms, the projects shown and the section ids. */
  id: ServiceId;
  /** Page heading and section-id prefix, when several pages share one core service. */
  title?: string;
  idPrefix?: string;
  meta: { title: string; description: string };
  hero: {
    eyebrow?: string;
    tagline: string;
    description?: string;
    trustNote?: string;
    form: FormCopy;
  };
  overview: SectionIntro & {
    image: ContentImage;
    reasons: { title: string; description: string }[];
  };
  /** Heading for this service's projects. The section is hidden if there are none. */
  projects: SectionIntro;
  offerings: SectionIntro & {
    items: { title: string; image: ContentImage; paragraphs: string[]; points: string[] }[];
  };
  /** Services by the stage a client's app is at, shown as tagged cards. */
  services: SectionIntro & {
    items: { title: string; icon: ServiceIconName; tags: string[]; description: string }[];
  };
  /** What working with us looks like for each kind of client, then what every client gets. */
  expectations: SectionIntro & {
    /** `title` labels the tab. `label` and `heading` sit above the description, defaulting to "How we start" and `title`. */
    scenarios: { title: string; label?: string; heading?: string; description: string }[];
    included: { title: string; items: string[] };
  };
  capabilities: SectionIntro & {
    items: { title: string; description: string }[];
  };
  process: SectionIntro & {
    steps: { title: string; description: string; image: ContentImage }[];
  };
  stack: SectionIntro & {
    groups: { title: string; icon: StackIconName; tools: string[] }[];
  };
  faqs: Faq[];
  enquiry: FormCopy & { formTitle: string };
};
