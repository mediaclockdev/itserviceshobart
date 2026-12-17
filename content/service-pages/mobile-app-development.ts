// Copy from the current live page: itserviceshobart.com.au/mobile-app-development-hobart/

import type { ServicePageContent } from "./types";

export const mobileAppDevelopment: ServicePageContent = {
  id: "mobile-app-development",

  meta: {
    title: "Mobile App Development Hobart | IT Services Hobart",
    description:
      "Looking for mobile app development in Hobart? We create custom iOS and Android apps that drive engagement, performance and business growth.",
  },

  hero: {
    eyebrow: "Most Trusted Mobile App Development Service in Hobart",
    tagline: "Local & Affordable Mobile App Solutions",
    description:
      "We are privileged as the most trusted mobile app development service in Hobart, delivering innovative and affordable digital solutions to businesses across Tasmania.",
    trustNote: "Trusted by 100+ Businesses in Tasmania",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  },

  overview: {
    eyebrow: "Why Choose IT Services Hobart",
    title: "Top Mobile App Development Service in Hobart",
    description:
      "With over 21 million smartphone users in Australia, the demand for mobile applications continues to surge. We believe in building apps that not only look great but also deliver measurable results.",
    image: {
      src: "/assets/images/shared/blog/mobile-app-benefits-hobart.webp",
      alt: "Customer using a cafe’s mobile app beside the Hobart waterfront",
    },
    reasons: [
      {
        title: "Custom Mobile Solutions",
        description:
          "Whether you’re a startup looking to launch your first app or an enterprise seeking to modernise, we ensure you get a powerful, feature-rich mobile solution tailored to your goals.",
      },
      {
        title: "Local Insight, Global Tech",
        description:
          "We combine local insight with global technology standards to deliver Android, iOS, IoT, and Cross-Platform Development solutions that fit your budget.",
      },
      {
        title: "Measurable Results",
        description:
          "Our team of experienced developers, designers, and strategists works closely with you to turn your ideas into dynamic, functional, and future-ready mobile applications.",
      },
    ],
  },

  projects: {
    eyebrow: "Our Recent Work",
    title: "Featured Mobile Apps",
  },

  offerings: {
    title: "Our Core Development Services",
    description:
      "Businesses in Tasmania increasingly rely on local developers who understand the market and offer cost-effective yet high-quality mobile app solutions.",
    items: [
      {
        title: "iOS App Development",
        image: {
          src: "/assets/images/services/mobile-app-development/ios-app-development.webp",
          alt: "iPhone showing an app dashboard in the IT Services Hobart office",
        },
        mobileImage: {
          src: "/assets/images/services/mobile-app-development/ios-app-development-mobile.webp",
          alt: "iPhone showing an app dashboard in the IT Services Hobart office",
        },
        paragraphs: [
          "With over 54% market share in Australia, iOS remains the preferred choice for premium app users. Our iOS app development service in Hobart focuses on creating elegant, reliable, and intuitive applications that meet Apple’s strict design and performance standards.",
          "Using Swift and Objective-C, we build native iPhone and iPad apps that offer lightning-fast performance, clean design, and advanced security. From concept to App Store deployment, we ensure every iOS app we deliver is optimised for user engagement.",
        ],
        points: ["Elegant & Intuitive UI", "Lightning-fast Performance", "App Store Optimization"],
      },
      {
        title: "Android App Development",
        image: {
          src: "/assets/images/shared/blog/web-application-development-hobart.webp",
          alt: "Two people testing an app on a phone beside a desktop monitor",
        },
        paragraphs: [
          // TODO: check with the client. This says Android dominates with 44%, but the iOS copy says iOS has over 54%.
          "Android continues to dominate the mobile market, with around 44% of Australian users choosing Android devices. Our Android app development team in Hobart designs and builds apps that perform efficiently across all devices and OS versions.",
          "We develop Android apps using Kotlin and Java, ensuring high performance, smooth navigation, and robust security. Whether it’s an eCommerce platform, educational tool, or logistics tracking system, we optimise your app for speed, usability, and long-term stability.",
        ],
        points: ["High Performance & Speed", "Smooth Navigation", "Robust Security"],
      },
      {
        title: "IoT App Development",
        image: {
          src: "/assets/images/shared/menu/support-maintenance.webp",
          alt: "Phone connecting to a contactless payment terminal",
        },
        paragraphs: [
          "The Internet of Things (IoT) is revolutionising how businesses and consumers interact with devices. Our IoT app development services help you connect smartphones with sensors, wearables, smart home systems, and industrial machinery, delivering data-driven control and automation.",
          "By integrating technologies like AWS IoT, Google Cloud IoT, and Raspberry Pi SDKs, we enable real-time monitoring, device management, and seamless connectivity, ideal for industries such as healthcare, logistics, manufacturing, and smart home solutions.",
        ],
        points: ["Real-time Monitoring", "Device Management", "Seamless Connectivity"],
      },
    ],
  },

  services: {
    title: "What We Can Do for Your Mobile App",
    description:
      "Whatever stage your app is at, there’s a service for it. Pick the one that matches where you are today.",
    items: [
      {
        title: "New App Builds",
        icon: "/assets/icons/app/new-app-builds.svg",
        tags: ["iOS", "Android", "MVP"],
        description:
          "A first release focused on the user journeys that prove your product, with room to grow after launch.",
      },
      {
        title: "App Rebuilds and Replatforming",
        icon: "/assets/icons/app/app-rebuilds-and-replatforming.svg",
        tags: ["Native", "Cross-platform"],
        description:
          "Move an ageing or struggling app onto a modern, maintainable codebase, keeping your existing users and data intact.",
      },
      {
        title: "Backend and Device Integration",
        icon: "/assets/icons/app/backend-and-device-integration.svg",
        tags: ["APIs", "Push", "Payments"],
        description:
          "Connect your app to your existing systems, payments, notifications, location, camera and device sensors.",
      },
      {
        title: "Offline Functionality and Performance Optimisation",
        icon: "/assets/icons/app/offline-functionality-and-sync.svg",
        tags: ["Offline Mode", "Sync", "Speed"],
        description:
          "Apps that keep working on poor networks, load quickly and handle data sync sensibly, which matters across regional Tasmania.",
      },
      {
        title: "App Release and Store Management",
        icon: "/assets/icons/app/app-release-and-store-submission.svg",
        tags: ["App Store", "Google Play", "CI/CD"],
        description:
          "We take care of signing, build pipelines, testing tracks and store review preparation, so every release is smooth and repeatable.",
      },
      {
        title: "Mobile App Review and Assessment",
        icon: "/assets/icons/app/mobile-app-review-and-audits.svg",
        tags: ["Audit", "Risk Report", "Roadmap"],
        description:
          "We review your app and release process, then give you a clear list of risks and a practical plan to fix them.",
      },
    ],
  },

  expectations: {
    title: "What You Can Expect from Us",
    description:
      "Every project is different. Here’s what working with us looks like, depending on where you’re starting from.",
    scenarios: [
      {
        title: "If you have an idea but no plan",
        description:
          "We start with discovery. We shape the idea, define your users, and set a realistic first release. You’ll receive a written scope and a clear estimate before committing to a build.",
      },
      {
        title: "If you’re a business replacing spreadsheets, paper or manual processes",
        description:
          "We map how your team works today and design an app that fits, then connect it to the tools you already use, so you don’t have to start over.",
      },
      {
        title: "If you already have an app that isn’t working",
        description:
          "We review it first. You get an honest assessment of what’s wrong and whether to fix, rebuild, or replatform, with costs and priorities laid out.",
      },
      {
        title: "If you have designs or a developer’s code already",
        description:
          "We build from what you have. We’ll review it, flag risks early and carry on from where you are without reinventing the work.",
      },
      {
        title: "If you’re building something personal or passion-driven",
        description:
          "We’ll keep the scope lean, focus on the features that matter most and help you launch something you can grow at your own pace.",
      },
    ],
    included: {
      title: "What every client gets",
      items: [
        "A named point of contact, in Hobart, who answers your calls",
        "Plain-English updates, with no jargon and no surprises",
        "Working demos at the end of every sprint",
        "A written scope and estimate before development starts",
        // TODO: check with the client. The brief marked this one "[confirm this]".
        "Full ownership of your code and designs",
        "Support and updates after launch",
      ],
    },
  },

  capabilities: {
    eyebrow: "What We Build",
    title: "Mobile App Development Capabilities",
    items: [
      {
        title: "Native iOS & Android",
        description: "Swift and Kotlin apps built for each platform's speed, look and feel.",
      },
      {
        title: "Cross-Platform Apps",
        description: "One Flutter or React Native codebase that runs on both iPhone and Android.",
      },
      {
        title: "UI/UX Design",
        description: "Clear, easy-to-use screens designed and tested with real users before we build.",
      },
      {
        title: "Backend & API Integration",
        description: "Secure servers, databases and connections to the systems your business already uses.",
      },
      {
        title: "IoT & Wearables",
        description: "Apps that talk to sensors, smart devices and wearables in real time.",
      },
      {
        title: "Launch & Support",
        description: "App Store and Google Play release, then updates, monitoring and fixes.",
      },
    ],
  },

  process: {
    eyebrow: "How We Work",
    title: "Our Development Process & Strategy",
    steps: [
      {
        title: "Research & Discovery",
        description:
          "We start by analysing your business needs, audience, and competitors to define the right mobile strategy.",
        image: {
          src: "/assets/images/shared/process/discovery-planning.webp",
          alt: "Team planning a project around a whiteboard",
        },
      },
      {
        title: "Design & Prototyping",
        description:
          "Our designers create wireframes and UI mockups for Android and iOS, ensuring the app experience is engaging.",
        image: {
          src: "/assets/images/shared/blog/app-development-customer-engagement.webp",
          alt: "Designer arranging mobile app wireframes on a glass wall",
        },
      },
      {
        title: "Development & Integration",
        description:
          "We code using the latest frameworks, integrate APIs and back-end systems, and ensure flawless performance.",
        image: {
          src: "/assets/images/shared/process/design-development.webp",
          alt: "Two people working on app designs and code across several monitors",
        },
      },
      {
        title: "Testing, Deployment & Support",
        description:
          "Each app undergoes multiple rounds of testing before launch. We publish and provide continuous support post-launch.",
        image: {
          src: "/assets/images/shared/process/testing-quality-assurance.webp",
          alt: "Developer reviewing test results across several monitors",
        },
      },
    ],
  },

  stack: {
    eyebrow: "Technologies We Use",
    title: "Our Technology Stack",
    description:
      "We use proven and affordable technologies to ensure cost-effective development without compromising performance, making us the most affordable app developers in Hobart.",
    groups: [
      { title: "Android", icon: "android", tools: ["Kotlin", "Java", "Android Studio", "Firebase"] },
      { title: "iOS", icon: "apple", tools: ["Swift", "Objective-C", "Xcode", "Core Data"] },
      { title: "IoT", icon: "microchip", tools: ["AWS IoT", "Google Cloud IoT", "Arduino SDKs"] },
      { title: "Cross-Platform", icon: "layers", tools: ["Flutter", "React Native"] },
      { title: "Back-End", icon: "server", tools: ["Node.js", "Laravel", "Django", "Firebase"] },
      { title: "Databases", icon: "database", tools: ["MySQL", "PostgreSQL", "MongoDB"] },
      { title: "Deployment", icon: "aws", tools: ["AWS", "Azure", "Docker"] },
      { title: "Integration", icon: "plug", tools: ["REST APIs", "GraphQL", "Third-party SDKs"] },
    ],
  },

  faqs: [
    {
      q: "How much does it cost to build an app in Hobart?",
      a: "It depends on scope, platforms, features, and integrations, which is why we scope each project after a discovery phase instead of quoting from a fixed list. You’ll get a written estimate tied to a clear feature list, so you know exactly what you’re paying for.",
    },
    {
      q: "Should I build a native app or a cross-platform app?",
      a: "Native apps, built specifically for iOS or Android, tend to perform better and access device features more directly. Cross-platform frameworks like Flutter or React Native let you build once for both platforms at a lower cost. We recommend whichever fits your budget and what the app needs to do.",
    },
    {
      q: "How long does app development take?",
      a: "A simple app typically takes 3–4 months. A more complex custom app can take 6–9 months, and IoT-integrated projects can run 6–12 months. We confirm a realistic timeline while scoping.",
    },
    {
      q: "Do you build for both iOS and Android?",
      a: "Yes. We build both, either as separate native apps or through a cross-platform framework, depending on the project.",
    },
    {
      q: "Do I need designs ready before I come to you?",
      a: "No, though it helps. If you haven’t done UX/UI design yet, we can start there or begin with scoping if the idea still needs shaping.",
    },
    {
      q: "Do you handle App Store and Google Play submission?",
      a: "Yes. Submission and approval are part of our process, along with support afterwards if anything needs fixing or updating.",
    },
    {
      q: "What happens after the app launches?",
      a: "We stay involved with fixes, updates, OS compatibility changes and scaling as your user base grows, instead of handing over the finished app and stepping away.",
    },
    {
      q: "Can you connect the app to my existing website or software?",
      a: "Yes. We integrate with websites, databases, CRMs, payment systems, and third-party tools through APIs.",
    },
    {
      q: "Where is IT Services Hobart based?",
      a: "We’re based in Hobart, Tasmania, and work with clients across Tasmania and the rest of Australia, in person or remotely.",
    },
    {
      q: "Do you work with businesses outside Hobart?",
      a: "Yes. Most of our development work can happen remotely, so being in Launceston, Devonport or interstate doesn’t change the process.",
    },
    {
      q: "Is the first consultation free?",
      a: "Yes. The initial conversation is free, with no obligation to continue.",
    },
  ],

  enquiry: {
    title: "Let’s Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  },
};
