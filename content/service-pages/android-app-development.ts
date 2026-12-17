import type { Faq } from "../types";
import type { ServicePageContent } from "./types";

type Page = ServicePageContent;

export const androidAppDevelopment = {
  meta: {
    title: "Android App Development Hobart | IT Services Hobart",
    description:
      "Android App Development in Hobart. Native apps for Android devices, built and supported by a local Tasmanian team.",
  },

  hero: {
    title:
      "Android App Development: Built for Your Business, Ready for Google Play",
    tagline:
      "We design, build and launch custom Android apps for Tasmanian businesses, from the first idea to a live listing on Google Play and the support that follows.",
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
    "Kotlin and Jetpack Compose",
    "Local, in-person support",
  ],

  whyCrossPlatform: {
    title: "Why Build a Dedicated Android App?",
    description:
      "A purpose-built Android app gives your business advantages a website cannot match, from push notifications to offline use.",
    items: [
      {
        title: "Direct Line to Customers",
        icon: "bell",
        tags: ["Push notifications", "Repeat customers"],
        description:
          "Push notifications bring people back with timely offers and reminders, without paying for ads every time.",
      },
      {
        title: "Better Everyday Experience",
        icon: "smartphone",
        tags: ["Native speed", "Device features"],
        description:
          "Fast loading, smooth navigation and features that use the camera, GPS and biometrics.",
      },
      {
        title: "Works Offline",
        icon: "wifiOff",
        tags: ["Offline mode", "Auto sync"],
        description:
          "Staff and customers stay productive in areas of Tasmania with patchy coverage, and data syncs when signal returns.",
      },
      {
        title: "Stronger Loyalty",
        icon: "heart",
        tags: ["Home screen presence", "Rewards"],
        description:
          "An icon on the home screen keeps your brand in front of customers every day.",
      },
      {
        title: "Smarter Operations",
        icon: "cpu",
        tags: ["Less paperwork", "Live data"],
        description:
          "Replace paper forms, manual timesheets and double handling with a simple, secure app.",
      },
      {
        title: "Flexible Reach",
        icon: "globe",
        tags: ["Phones and tablets", "Rugged devices"],
        description:
          "Android runs on phones, tablets and rugged handhelds, which suits both consumer and business use.",
      },
    ],
  } satisfies Page["services"],

  planning: {
    title: "Planning Before Code:",
    description: "Getting the Foundations Right",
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
        title: "Plan for Real Devices",
        label: "Built for Android",
        heading: "Designed for the Phones Your Customers Use",
        description:
          "We choose a sensible minimum Android version and target screen sizes based on who your customers are. That keeps the app fast and reliable without wasting budget on devices nobody uses.",
      },
      {
        title: "See It Before We Build It",
        label: "Test early",
        heading: "Tap Through Your App First",
        description:
          "You try interactive screens of your app on your own Android phone before any production code is written. Changing a design costs very little at this stage, and a lot more once development is underway.",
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
        "Target devices and Android versions",
        "Existing systems and integrations",
        "Scope, timeline and written estimate",
      ],
    },
  } satisfies Page["expectations"],

  // TODO: show 3 to 6 real Android projects here, each with a "View Case Study" link. For now it shows the Mobile App Development projects.
  projects: {
    title: "Android Apps We Have Built",
  } satisfies Page["projects"],

  stack: {
    title: "Our Android Development Stack",
    description:
      "We use modern, officially supported Android tools, so your app stays fast, secure and easy to maintain for years.",
    groups: [
      {
        title: "Android",
        icon: "android",
        tools: [
          "Kotlin",
          "Jetpack Compose",
          "Material Design",
          "Android Studio",
        ],
      },
      {
        title: "Architecture",
        icon: "layers",
        tools: ["Android Jetpack", "MVVM", "Room", "Coroutines"],
      },
      {
        title: "Cross-Platform",
        icon: "layers",
        tools: ["Flutter", "React Native (if you also need iPhone)"],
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
          "Google Play Console",
          "AWS",
          "Google Cloud",
          "CI/CD pipelines",
        ],
      },
      {
        title: "Integration",
        icon: "plug",
        tools: [
          "Google Pay",
          "Stripe",
          "Firebase notifications",
          "Google Maps",
        ],
      },
      {
        title: "IoT",
        icon: "microchip",
        tools: [
          "Bluetooth Low Energy",
          "MQTT",
          "smart device and sensor connections",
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
          "We plan how the app, back end and integration fit together using modern Android tools, so it can grow with your business.",
        image: {
          src: "/assets/images/shared/process/strategy-architecture.webp",
          alt: "Team mapping out an app's structure",
        },
      },
      {
        title: "UX/UI Design",
        description:
          "We create wireframes and tappable prototypes that follow Material Design, so you can approve the experience before development starts.",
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
          "We test function, speed, battery use and security on real Android devices, across different screen sizes and Android versions.",
        image: {
          src: "/assets/images/shared/process/testing-quality-assurance.webp",
          alt: "Developer reviewing test results across several monitors",
        },
      },
      {
        title: "Launch, Support and Maintenance",
        description:
          "We prepare your Google Play listing, handle submission and review, then stay on for updates, fixes and new Android releases.",
        image: {
          src: "/assets/images/shared/process/launch-support-maintenance.webp",
          alt: "Team supporting an app after launch",
        },
      },
    ],
  } satisfies Page["process"],

  tasmanianBusinesses: {
    title: "Android Apps for Tasmanian Businesses",
    items: [
      {
        title: "Tourism and Hospitality",
        description:
          "Bookings, tour guides, ordering, loyalty and visitor information for operators and venues.",
      },
      {
        title: "Retail",
        description:
          "Online ordering, rewards, click-and-collect and barcode scanning for local shops.",
      },
      {
        title: "Trades and Field Services",
        description:
          "Job sheets, quotes, timesheets and photo capture that work offline on site.",
      },
      {
        title: "Health and Community Services",
        description:
          "Appointment booking, client communication and reminders for clinics and community groups.",
      },
      {
        title: "Food, Agriculture and Marine",
        description:
          "Ordering, stock tracking, traceability and field data capture for Tasmanian producers.",
      },
      {
        title: "Logistics and Delivery",
        description:
          "Driver apps, route support and proof of delivery for transport and courier teams.",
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
          "We recommend what suits your goals and budget. If a cross-platform build or an iPhone app serves you better than Android alone, we'll tell you.",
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
      q: "How much does it cost to build an Android app in Hobart?",
      a: "Cost depends on features, design, integrations, and complexity. A simple app costs far less than a platform with user accounts, payments, and a custom back end. We provide a written estimate after discovery.",
    },
    {
      q: "How long does Android app development take?",
      a: "A focused first version often takes a few months, while larger or more complex apps take longer. We give you a realistic timeline once the scope is agreed.",
    },
    {
      q: "Which programming language do you use for Android apps?",
      a: "Kotlin is our main language, with Jetpack Compose for the interface. Google's recommended approach for modern Android development.",
    },
    {
      q: "Will the app work on all Android phones?",
      a: "We design a wide range of devices and Android versions and test real hardware. No app can promise perfection on every handset ever made, but we target the devices your customers actually use.",
    },
    {
      q: "Do you handle Google Play publishing and support?",
      a: "Yes. We set up your Google Play developer account under your business name, prepare the listing, manage the review process, and provide updates and support after launch.",
    },
  ] satisfies Faq[],

  cta: {
    title: "Ready to Put Your App on Google Play?",
    description:
      "Share your idea and we'll give you practical, honest advice on how to turn it into a polished Android app.",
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
