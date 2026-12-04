// Company numbers, shown on the Home and About pages.

import type { ContentImage } from "./types";

export type Stat = { label: string; value: string; image: ContentImage };

export const stats: Stat[] = [
  {
    label: "Years of Industry Experience",
    value: "8+",
    image: { src: "/assets/images/shared/stats/industry-experience.webp", alt: "IT professional working at computer monitors" },
  },
  {
    label: "Core Technology Services",
    value: "6",
    image: { src: "/assets/images/shared/stats/technology-services.webp", alt: "Business technology devices on an office desk" },
  },
  {
    label: "Founded in Hobart",
    value: "2018",
    image: { src: "/assets/images/shared/stats/founded-2018.webp", alt: "Glass plaque displaying 2018" },
  },
  {
    label: "Local Focus",
    value: "Hobart",
    image: { src: "/assets/images/shared/stats/hobart-waterfront.webp", alt: "Hobart waterfront and kunanyi / Mount Wellington" },
  },
];
