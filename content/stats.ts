// Company numbers, shown on the Home and About pages.

import type { ContentImage } from "./types";

export type Stat = { label: string; value: string; image: ContentImage };

export const stats: Stat[] = [
  {
    label: "Years of Industry Expertise",
    value: "8+",
    image: { src: "/assets/images/shared/stats/industry-experience-card.webp", alt: "IT professional working at computer monitors" },
  },
  {
    label: "Core Technology Services",
    value: "6",
    image: { src: "/assets/images/shared/stats/technology-services-card.webp", alt: "Business technology devices on an office desk" },
  },
  {
    label: "Satisfied Clients",
    value: "100+",
    image: { src: "/assets/images/shared/stats/satisfied-clients.webp", alt: "Smiling client shaking hands with a team member" },
  },
  {
    label: "Local Focus",
    value: "Hobart",
    image: { src: "/assets/images/shared/stats/hobart-waterfront-card.webp", alt: "Hobart waterfront and kunanyi / Mount Wellington" },
  },
];
