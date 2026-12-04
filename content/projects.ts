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
};

export const projects: Project[] = [
  {
    service: "mobile-app-development",
    category: "Mobile Application",
    title: "Neuworld · Fashion Shopping App",
    description:
      "A mobile shopping experience for discovering fashion drops, browsing collections and purchasing trend-led clothing and accessories.",
    image: {
      src: "/assets/images/shared/projects/neuworld.png",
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
      src: "/assets/images/shared/projects/holistic-wellbeing.png",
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
      src: "/assets/images/shared/projects/ksi-karkab.png",
      alt: "Karaoke singing mobile application displayed on a smartphone",
    },
    video: "/assets/videos/ksi-karkab-preview.mp4",
  },
  {
    service: "web-development",
    category: "Website",
    title: "Nail Nook · Website",
    description:
      "A polished, responsive website showcasing luxury nail artistry, services and bookings.",
    image: {
      src: "/assets/images/shared/projects/nail-nook.png",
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
      src: "/assets/images/shared/projects/citykey.png",
      alt: "CityKey mobile application showing an advertising analytics dashboard on a smartphone",
    },
    video: "/assets/videos/citykey-preview.mp4",
  },
];
