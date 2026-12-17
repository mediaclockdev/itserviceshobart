import type { Faq } from "../types";
import type { ServicePageContent } from "./types";

type Page = ServicePageContent;

export const iosAppDevelopment = {
  meta: {
    title: "iOS App Development Hobart | IT Services Hobart",
    description:
      "iOS App Development in Hobart. Native apps for iPhone and iPad, built and supported by a local Tasmanian team.",
  },

  hero: {
    title: "iOS App Development: iPhone and iPad Apps for Business",
    tagline:
      "We design, build and launch custom iOS apps for Tasmanian businesses, from the first sketch through App Store approval and the support that follows.",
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
    "Swift and Swift UI",
    "Local, in-person support",
  ],

  whyCrossPlatform: {
    title: "Why Build a Dedicated iOS App?",
    description:
      "A purpose-built iPhone app gives your business a premium experience a website alone cannot match, from Apple Pay to push notifications.",
    items: [
      {
        title: "A Premium Experience",
        icon: "star",
        tags: ["Native speed", "Smooth design"],
        description:
          "Native speed, fluid animation and familiar gestures make your app a pleasure to use.",
      },
      {
        title: "Trusted Sign-In and Security",
        icon: "shieldCheck",
        tags: ["Face ID", "Privacy first"],
        description:
          "Face ID, Touch ID and Apple's privacy controls make logging in quick and data protection feel safe.",
      },
      {
        title: "Faster Checkout",
        icon: "creditCard",
        tags: ["Apple Pay", "One-tap payment"],
        description:
          "Apple Pay speeds up purchases and cuts abandoned carts, so more visitors become paying customers.",
      },
      {
        title: "Stay in Touch",
        icon: "bell",
        tags: ["Push notifications", "Repeat customers"],
        description:
          "Push notifications to bring customers back with timely offers and reminders, without paying for ads every time.",
      },
      {
        title: "Works Offline",
        icon: "wifiOff",
        tags: ["Offline mode", "Auto sync"],
        description:
          "Staff and customers stay productive when signal drops, and data syncs when a connection returns.",
      },
      {
        title: "iPhone, iPad and Beyond",
        icon: "devices",
        tags: ["iPhone and iPad", "Widgets"],
        description:
          "One app can serve phones and tablets and extend to widgets and the Apple Watch where it adds value.",
      },
    ],
  } satisfies Page["services"],

  planning: {
    title: "Planning Before Code:",
    description: "How We Protect Your Budget",
    scenarios: [
      {
        title: "Clarify Your Goals",
        label: "How we start",
        heading: "Start With Why, Not Features",
        description:
          "We begin with what the app must achieve for your business, who will use it and how success is measured. Every feature then has a reason to exist, and nothing is built just because it sounded good.",
      },
      {
        title: "Define the First Release",
        label: "Keep it focused",
        heading: "Launch Lean, Then Grow",
        description:
          "We separate must-have features from nice-to-have, so your first version is focused and affordable. You get real users and real feedback sooner and add features once they have proven their value.",
      },
      {
        title: "Plan for Apple Standards",
        label: "Built for iOS",
        heading: "Designed to Pass Review First Time",
        description:
          "We plan around Apple's design guidelines and App Store rules from day one, including privacy requirements. That means a more natural experience for users and fewer delays at approval.",
      },
      {
        title: "See It Before We Build It",
        label: "Test early",
        heading: "Tap Through Your App First",
        description:
          "You try interactive screens of your app on your own iPhone before any production code is written. Changing a design costs very little at this stage, and a lot more once development is underway.",
      },
      {
        title: "Agree a Written Estimate",
        label: "No surprises",
        heading: "A Clear Scope, Timeline and Price",
        description:
          "Before development begins, you receive the scope, timeline, and cost in writing. You know exactly what you are getting and what it costs, so there are no surprises about mid-projects.",
      },
    ],
    included: {
      title: "What Our Discovery Covers",
      items: [
        "Business goals and success measures",
        "User needs and app journeys",
        "Must-have and nice-to-have features",
        "Devices and iOS versions to support",
        "Existing systems and integrations",
        "Scope, timeline and written estimate",
      ],
    },
  } satisfies Page["expectations"],

  // TODO: show 3 to 6 real iOS projects here, each with a "View Case Study" link. For now it shows the Mobile App Development projects.
  projects: {
    title: "Apps We Have Built",
  } satisfies Page["projects"],

  stack: {
    title: "Our iOS Technology Stack",
    description:
      "We use Apple's own modern tools, so your app stays fast, secure, and ready for future iOS releases.",
    groups: [
      {
        title: "iOS",
        icon: "apple",
        tools: ["Swift", "SwiftUI", "UIKit", "Xcode"],
      },
      {
        title: "Architecture",
        icon: "layers",
        tools: ["MVVM", "Combine", "Swift Concurrency", "SwiftData"],
      },
      {
        title: "Cross-Platform",
        icon: "layers",
        tools: ["Flutter", "React Native (if you also need Android)"],
      },
      {
        title: "Back-End",
        icon: "server",
        tools: ["Node.js", "Laravel", "Python", "REST and GraphQL APIs"],
      },
      {
        title: "Databases",
        icon: "database",
        tools: ["PostgreSQL", "MySQL", "MongoDB", "Firebase"],
      },
      {
        title: "Deployment",
        icon: "aws",
        tools: [
          "App Store Connect",
          "TestFlight",
          "AWS",
          "Google Cloud",
          "CI/CD pipelines",
        ],
      },
      {
        title: "Integration",
        icon: "plug",
        tools: [
          "Apple Pay",
          "Sign in with Apple",
          "Stripe",
          "Firebase notifications",
          "Apple Maps",
        ],
      },
      {
        title: "IoT",
        icon: "microchip",
        tools: [
          "Bluetooth Low Energy",
          "MQTT",
          "Smart device and sensor connections",
        ],
      },
    ],
  } satisfies Page["stack"],

  process: {
    title: "Our 6-Step Process",
    steps: [
      {
        title: "Discovery and Scoping",
        description:
          "We define what the app must do, who it is for and what a realistic first release looks like.",
        image: {
          src: "/assets/images/shared/process/discovery-planning.webp",
          alt: "Team planning a project around a whiteboard",
        },
      },
      {
        title: "Strategy and Architecture",
        description:
          "We plan how the app, back end and integration fit together using modern Apple tools, so it can grow with your business.",
        image: {
          src: "/assets/images/shared/process/strategy-architecture.webp",
          alt: "Team mapping out an app's structure",
        },
      },
      {
        title: "UX/UI Design",
        description:
          "We create wireframes and tappable prototypes that follow Apple's Human Interface Guidelines, so you can approve the experience before development starts.",
        image: {
          src: "/assets/images/shared/blog/app-development-customer-engagement.webp",
          alt: "Designer arranging mobile app wireframes on a glass wall",
        },
      },
      {
        title: "Agile Development",
        description:
          "Work is delivered in short sprints. You see real progress regularly and can steer the project as it develops.",
        image: {
          src: "/assets/images/shared/process/design-development.webp",
          alt: "Two people working on app designs and code across several monitors",
        },
      },
      {
        title: "Testing and Quality Assurance",
        description:
          "We test function, speed, battery use and security on real iPhones and iPads, and share builds with you through TestFlight.",
        image: {
          src: "/assets/images/shared/process/testing-quality-assurance.webp",
          alt: "Developer reviewing test results across several monitors",
        },
      },
      {
        title: "Launch, Support and Maintenance",
        description:
          "We prepare your App Store listing, handle submission and review, then stay on for updates, fixes and new iOS releases.",
        image: {
          src: "/assets/images/shared/process/launch-support-maintenance.webp",
          alt: "Team supporting an app after launch",
        },
      },
    ],
  } satisfies Page["process"],

  tasmanianBusinesses: {
    title: "iOS Apps for Tasmanian Businesses",
    items: [
      {
        title: "Tourism and Hospitality",
        description:
          "Bookings, tour guides, ordering, loyalty and visitor information for operators and venues.",
      },
      {
        title: "Retail",
        description:
          "Online ordering, rewards, Apple Pay checkout and click-and-collect for local shops.",
      },
      {
        title: "Trades and Field Services",
        description:
          "Job sheets, quoting, timesheets and photo capture on iPhone and iPad, even offline.",
      },
      {
        title: "Health and Wellbeing",
        description:
          "Appointment booking, client communication and reminders for clinics and practitioners.",
      },
      {
        title: "Professional Services",
        description:
          "Client portals, secure messaging and document sharing for firms and consultants.",
      },
      {
        title: "Education and Community",
        description:
          "Member apps, event check-in and communication tools for schools and community groups.",
      },
    ],
  } satisfies Page["capabilities"],

  whyUs: {
    title: "Why Hobart Businesses Choose Us",
    description:
      "Real people, real accountability, and a team that is a short drive away.",
    image: {
      src: "/assets/images/shared/stats/hobart-waterfront.webp",
      alt: "Hobart waterfront",
    },
    mobileImage: { src: "/assets/images/shared/stats/hobart-waterfront-mobile.webp", alt: "Hobart waterfront and kunanyi / Mount Wellington" },
    reasons: [
      {
        title: "Local and Accountable",
        description:
          "We are based in Hobart, so you can meet the people building your app. We also work with clients across Tasmania and Australia, in person or online.",
      },
      {
        title: "Honest Advice",
        description:
          "We recommend what suits your goals and budget. If a cross-platform build or an Android app serves you better than iOS alone, we'll tell you.",
      },
      {
        title: "One Team, Whole Solution",
        description:
          "App, website, hosting, digital marketing and ongoing technical support all in one place, with plain-English communication.",
      },
    ],
  } satisfies Page["overview"],

  reviewsTitle: "What Our Clients Say",

  faqTitle: "Frequently Asked Questions",

  faqs: [
    {
      q: "How much does it cost to build an iOS app in Hobart?",
      a: "Cost depends on features, design, integrations, and complexity. A simple app costs far less than a platform with user accounts, payments, and a custom back end. We provide a written estimate after discovery.",
    },
    {
      q: "How long does iOS app development take?",
      a: "A focused first version often takes a few months, while larger or more complex apps take longer. We give you a realistic timeline once the scope is agreed.",
    },
    {
      q: "Which programming language do you use for iOS apps?",
      a: "Swift is our main language, with SwiftUI for the interface. It is Apple's recommended approach for modern iOS development.",
    },
    {
      q: "Will the app work on iPad as well as iPhone?",
      a: "Yes. We can design the app to adapt to iPad screens or build a dedicated iPad layout if your use case calls for it.",
    },
    {
      q: "Do you handle App Store publishing and support?",
      a: "Yes. We set up your Apple Developer account under your business name, prepare the listing, manage the review process, and provide updates and support after launch.",
    },
  ] satisfies Faq[],

  cta: {
    title: "Ready to Launch on the App Store?",
    description:
      "Share your idea and we'll give you practical, honest advice on how to turn it into a polished iPhone app.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let's Build Something Amazing Together",
    description:
      "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  } satisfies Page["enquiry"],
};
