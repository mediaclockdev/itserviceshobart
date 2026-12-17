// Portfolio projects. Home shows the first four; a service page shows the ones for its service.

import type { ServiceId } from "./services";
import type { ContentImage } from "./types";

export type Project = {
  service: ServiceId;
  category: string;
  title: string;
  description: string;
  image: ContentImage;
  /** Silent clip that plays on hover. */
  video: string;
  /** Detail page at /our-work/<slug>. Projects without one have no Explore link. */
  caseStudy?: CaseStudy;
};

export type CaseStudy = {
  slug: string;
  name: string;
  intro: string;
  meta: [label: string, value: string][];
  challenge: string[];
  approach: string[];
  features: { title: string; points: string[] }[];
  experience: string;
};

export const caseStudyHref = (study: CaseStudy) => `/our-work/${study.slug}`;

export const projects: Project[] = [
  {
    service: "mobile-app-development",
    category: "Mobile Application",
    title: "Neuworld · Fashion Shopping App",
    description:
      "A mobile shopping experience for discovering fashion drops, browsing collections and purchasing trend-led clothing and accessories.",
    image: {
      src: "/assets/images/shared/projects/neuworld.webp",
      alt: "Neuworld fashion shopping mobile application displayed on a smartphone",
    },
    video: "/assets/videos/neuworld-preview.mp4",
  },
  {
    service: "web-development",
    category: "Website",
    title: "Holistic Wellbeing · Wellness Website",
    description:
      "A calm, responsive website for presenting wellbeing services, building trust and helping visitors explore support options.",
    image: {
      src: "/assets/images/shared/projects/holistic-wellbeing.webp",
      alt: "Holistic wellbeing website displayed on a tablet",
    },
    video: "/assets/videos/holistic-wellbeing-preview.mp4",
  },
  {
    service: "mobile-app-development",
    category: "Mobile App",
    title: "Karkab · Karaoke Singing App",
    description:
      "A karaoke singing experience for discovering songs, recording performances and enjoying music through a mobile-first interface.",
    image: {
      src: "/assets/images/shared/projects/karkab.webp",
      alt: "Karaoke singing mobile application displayed on a smartphone",
    },
    video: "/assets/videos/ksi-karkab-preview.mp4",
    caseStudy: {
      slug: "karkab",
      name: "Karkab",
      intro:
        "A mobile karaoke experience built for a Sudanese audience, focused on smooth audio playback, real-time lyrics, and simple everyday use.",
      meta: [
        ["Industry", "Music & Entertainment"],
        ["Platforms", "iOS, Android"],
        ["Audience", "Sudanese users"],
        ["Core experience", "Mobile karaoke"],
      ],
      challenge: [
        "Launching a mobile karaoke app for a specific audience takes more than just playing songs—lyrics need to stay in sync, playback needs to feel responsive, and the app needs to stay easy to use without unnecessary clutter. At the same time, getting a first version out quickly means avoiding heavy early roadblocks while still leaving room for the product to grow.",
        "As content and user needs evolve over time, teams also need a straightforward way to manage songs and updates without getting slowed down by rigid setups.",
      ],
      approach: [
        "This project focuses on shipping a lean, practical first version of Karkab across iOS and Android that gets core karaoke playback and synced lyrics right from day one.",
        "Rather than overcomplicating early launches, the plan pairs a clean mobile experience with content management controls and ready-to-use tracks so the team can launch faster and adapt as features expand later.",
      ],
      features: [
        {
          title: "Audio Playback & Synced Lyrics",
          points: [
            "Supports audio-based karaoke song playback built for smooth, reliable listening and singing",
            "Keeps lyrics aligned in real time so users can follow along naturally",
          ],
        },
        {
          title: "Simple Mobile Experience",
          points: [
            "Uses a clean, minimal interface designed to keep the focus on songs and lyrics",
            "Built for fast, responsive performance across iOS and Android devices",
          ],
        },
        {
          title: "Content Management & Track Readiness",
          points: [
            "Includes back-office tools to organise and manage song content smoothly",
            "Works with pre-prepared tracks upfront to keep early rollout practical and focused",
          ],
        },
      ],
      experience:
        "Designed around quick, fuss-free mobile use for a Sudanese audience, the Karkab experience makes finding and singing along to tracks straightforward without overwhelming screens. Behind the scenes, a practical content setup helps the team keep songs organised and ready as the app grows.",
    },
  },
  {
    service: "web-development",
    category: "Website",
    title: "Nail Nook · Website",
    description:
      "A polished, responsive website showcasing luxury nail artistry, services and bookings.",
    image: {
      src: "/assets/images/shared/projects/nail-nook.webp",
      alt: "Nail Nook luxury nail artistry website displayed on a desktop monitor",
    },
    video: "/assets/videos/nail-nook-preview.mp4",
  },
  {
    service: "mobile-app-development",
    category: "Mobile App",
    title: "CityKey · Business Chat & QR Code Generator",
    description:
      "A platform for managing teams, communicating privately with clients, and creating QR codes for customer engagement.",
    image: {
      src: "/assets/images/shared/projects/citykey.webp",
      alt: "CityKey mobile application showing an advertising analytics dashboard on a smartphone",
    },
    video: "/assets/videos/citykey-preview.mp4",
  },
];
