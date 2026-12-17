import type { Faq } from "../types";
import type { ServicePageContent } from "./types";

type Page = ServicePageContent;

export const crossPlatformAppDevelopment = {
  meta: {
    title: "Cross-Platform App Development Hobart | IT Services Hobart",
    description:
      "Cross-platform app development in Hobart. One app for iPhone and Android, built and supported by a local Tasmanian team.",
  },

  hero: {
    title: "Cross-Platform App Development: One App, Every Phone",
    tagline:
      "One app for both iPhone and Android, helping Tasmanian businesses reach more customers without the cost of two separate builds.",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  } satisfies Page["hero"] & { title: string },

  trust: [
    "Hobart-based team",
    "Established in 2018",
    "8+ years of IT experience",
    "iOS and Android",
    "Local, in-person support",
  ],

  whyCrossPlatform: {
    title: "Why Choose Cross-Platform for Your App?",
    description:
      "For most business apps, a single cross-platform build delivers iPhone and Android reach with lower cost and faster delivery.",
    items: [
      { title: "Lower Build Cost", icon: "dollar", tags: ["One codebase", "One team"], description: "One team and one codebase replace two parallel projects, so more of your budget goes into features and design." },
      { title: "Faster Launch", icon: "rocket", tags: ["Both stores", "One cycle"], description: "Both app stores are targeted from the same development cycle, which gets your app in front of customers sooner." },
      { title: "Consistent Experience", icon: "layers", tags: ["Same brand", "Same flow"], description: "Customers on iPhone and Android see the same brand, the same features and the same flow." },
      { title: "Simpler Updates", icon: "cloudDownload", tags: ["Fix once", "Release everywhere"], description: "Fix a bug or add a feature once, then release it to every user at the same time." },
      { title: "Easier Maintenance", icon: "wrench", tags: ["Fewer moving parts", "Lower running costs"], description: "A single codebase means fewer moving parts to look after and lower running costs over the life of the app." },
      { title: "Wider Reach From Day One", icon: "globe", tags: ["iPhone users", "Android users"], description: "You don't have to guess which platform your customers prefer, because you launch for both." },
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
        title: "Choose the Right Technology",
        label: "Pick the right tools",
        heading: "The Right Framework for Your Product",
        description:
          "Flutter, React Native or another approach, we recommend what fits your features, budget and timeline, and explain why in plain language. You never pay for technology your app doesn't need.",
      },
      {
        title: "See It Before We Build It",
        label: "Test early",
        heading: "Tap Through Your App First",
        description:
          "You try interactive screens of your app on your own phone before any production code is written. Changing a design costs very little at this stage, and a lot more once development is underway.",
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
      title: "What our discovery covers",
      items: [
        "Business goals and success measures",
        "User needs and app journeys",
        "Must-have and nice-to-have features",
        "Existing systems and integrations",
        "Recommended tech and architecture",
        "Scope, timeline and written estimate",
      ],
    },
  } satisfies Page["expectations"],

  projects: {
    title: "Apps We Have Built",
  } satisfies Page["projects"],

  stack: {
    title: "Our Cross-Platform Technology Stack",
    description: "We choose tools to fit your product, not the other way round. These are the technologies we use most.",
    groups: [
      { title: "Cross-Platform", icon: "layers", tools: ["Flutter", "React Native", "Dart", "TypeScript"] },
      { title: "Android", icon: "android", tools: ["Kotlin", "Jetpack Compose", "Android Studio"] },
      { title: "iOS", icon: "apple", tools: ["Swift", "SwiftUI", "Xcode"] },
      { title: "Back-End", icon: "server", tools: ["Node.js", "Laravel", "Python", "REST and GraphQL APIs"] },
      { title: "Databases", icon: "database", tools: ["PostgreSQL", "MySQL", "MongoDB", "Firebase"] },
      { title: "Deployment", icon: "aws", tools: ["AWS", "Google Cloud", "App Store Connect", "Google Play Console"] },
      { title: "Integration", icon: "plug", tools: ["Stripe", "Apple Pay and Google Pay", "Firebase notifications", "Google Maps"] },
      { title: "IoT", icon: "microchip", tools: ["Bluetooth Low Energy", "MQTT", "smart device and sensor connections"] },
    ],
  } satisfies Page["stack"],

  process: {
    title: "Our 6-Step Process",
    steps: [
      { title: "Discovery and Scoping", description: "We learn about your business, your customers and your goals, then agree on a realistic first release.", image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" } },
      { title: "Strategy and Architecture", description: "We choose the right framework and plan how the app, back end and integrations fit together, so it can grow with you.", image: { src: "/assets/images/shared/process/strategy-architecture.webp", alt: "Team mapping out an app's structure" } },
      { title: "UX/UI Design", description: "We turn ideas into wireframes and interactive prototypes you can try on your own phone and approve before development starts.", image: { src: "/assets/images/shared/blog/app-development-customer-engagement.webp", alt: "Designer arranging mobile app wireframes on a glass wall" } },
      { title: "Agile Development", description: "Work is delivered in short sprints. You see working features regularly, so feedback is built in and problems surface early.", image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people working on app designs and code across several monitors" } },
      { title: "Testing and Quality Assurance", description: "We test on real iPhones and Android devices of different sizes and OS versions, checking function, speed and security.", image: { src: "/assets/images/shared/process/testing-quality-assurance.webp", alt: "Developer reviewing test results across several monitors" } },
      { title: "Launch, Support and Maintenance", description: "We handle App Store and Google Play submission, then stay on for updates, fixes and improvements as your user base grows.", image: { src: "/assets/images/shared/process/launch-support-maintenance.webp", alt: "Team supporting an app after launch" } },
    ],
  } satisfies Page["process"],

  tasmanianBusinesses: {
    title: "Apps for Tasmanian Businesses",
    items: [
      { title: "Tourism and Hospitality", description: "Bookings, itineraries, ordering, loyalty and visitor guides for operators and venues." },
      { title: "Retail and Hospitality", description: "Online ordering, memberships, rewards and click-and-collect for local shops and cafes." },
      { title: "Health and Wellbeing", description: "Appointment booking, client portals and reminders for clinics and practitioners." },
      { title: "Trades and Field Services", description: "Job management, quoting, timesheets and photo reporting that work even with patchy signals." },
      { title: "Food, Agriculture and Marine", description: "Direct-to-customer ordering, stock tracking and field data capture for Tasmanian producers." },
      { title: "Startups and New Ventures", description: "A lean first version to test your idea with real users before you invest further." },
    ],
  } satisfies Page["capabilities"],

  whyUs: {
    title: "Why Hobart Businesses Choose Us",
    description: "Real people, real accountability, and a team that is a short drive away.",
    image: {
      src: "/assets/images/shared/stats/hobart-waterfront.webp",
      alt: "Hobart waterfront",
    },
    mobileImage: { src: "/assets/images/shared/stats/hobart-waterfront-mobile.webp", alt: "Hobart waterfront and kunanyi / Mount Wellington" },
    reasons: [
      {
        title: "Local and Accountable",
        description:
          "We are based in Hobart, so you can sit down with the people building your app. We also work with clients across Tasmania and Australia, in person or online.",
      },
      {
        title: "Honest Advice",
        description:
          "We recommend what fits your goals and budget, not the most expensive option. If native development or a web app would serve you better, we'll say so.",
      },
      {
        title: "One Team, Whole Solution",
        description:
          "App, website, hosting, digital marketing and ongoing technical support all in one place, with clear communication and no jargon.",
      },
    ],
  } satisfies Page["overview"],

  reviewsTitle: "What Our Clients Say",

  faqs: [
    {
      q: "What is cross-platform app development?",
      a: "It means building one app from a single codebase that runs on both iPhone and Android, instead of creating two separate apps. You get the same features on every device with far less duplicated effort.",
    },
    {
      q: "Is a cross-platform app as good as a native app?",
      a: "For most business apps, yes. Modern frameworks like Flutter and React Native deliver smooth, near-native performance. Only a small share of projects, usually those with heavy graphics or specialized hardware needs, benefit from going fully native.",
    },
    {
      q: "Should I choose Flutter or React Native?",
      a: "Flutter suits custom design and animation. React Native suits businesses that already use React for their website. We recommend one after a short conversation about your goals, budget, and timeline.",
    },
    {
      q: "How much does it cost and how long does it take?",
      a: "Cost and time depend on features, design, and integrations. Because one codebase serves both platforms, it is generally more economical than building two native apps. We provide a written estimate and timeline after discovery.",
    },
    {
      q: "Do you publish the app and support it after launch?",
      a: "Yes. We prepare and submit your app to the App Store and Google Play, then offer maintenance, updates, security patches and improvements as your business grows.",
    },
  ] satisfies Faq[],

  cta: {
    title: "Ready to Build Your App?",
    description:
      "Tell us your idea and we'll give you honest advice on the best way to bring it to life, on both iPhone and Android.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let's Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  } satisfies Page["enquiry"],
};
