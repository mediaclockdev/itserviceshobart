import type { Faq } from "../types";
import type { ServicePageContent } from "./types";

type Page = ServicePageContent;

export const customSoftwareDevelopment = {
  meta: {
    title: "Custom Software Development Hobart | IT Services Hobart",
    description:
      "Secure, scalable custom software for Hobart and Tasmanian businesses: automate workflows, manage operations and connect your existing tools, with local support.",
  },

  hero: {
    title: "Custom Software Development: Software Built Around Your Business",
    tagline: "Customized software that fits how you work, not the other way round.",
    description:
      "We build secure, scalable custom software to automate workflows, manage operations and connect your existing tools, backed by local support.",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  } satisfies Page["hero"] & { title: string },

  // The copy doc has no trust strip for this page; these are the site-wide facts used on the other service pages.
  trust: [
    "Hobart-based team",
    "Operating in Tasmania since 2018",
    "8+ years of IT experience",
    "React, Next.js, Node.js and Laravel",
    "Local, in-person support",
  ],

  whyInvest: {
    title: "Why Choose Custom Software?",
    description:
      "Off-the-shelf software forces you to adapt your business to it, while custom software is built to fit your processes, your data and your goals.",
    items: [
      {
        title: "Built Around Your Processes",
        icon: "workflow",
        tags: ["Customize workflows", "No wasted features"],
        description: "Features and workflows match how your team actually works, with no unused extras and no awkward workarounds.",
      },
      {
        title: "Save Time with Automation",
        icon: "refresh",
        tags: ["Less manual work", "Fewer errors"],
        description:
          "Automate repetitive tasks such as data entry, reporting, invoicing and approvals, so your team can focus on higher-value work.",
      },
      {
        title: "Connect Your Systems",
        icon: "link",
        tags: ["API integrations", "One source of truth"],
        description:
          "Link your software to accounting, CRM, payments, email and other tools, so data flows between them without copy-and-paste.",
      },
      {
        title: "Own Your Competitive Edge",
        icon: "trophy",
        tags: ["Unique capabilities", "Full ownership"],
        description: "Software designed for your business can do what your competitors' generic tools cannot, and no one else has it.",
      },
      {
        title: "Secure and Controlled",
        icon: "lock",
        tags: ["User roles", "Data protection"],
        description: "Role-based access, encrypted data and regular backups keep your sensitive business information protected.",
      },
      {
        title: "Ready to Scale",
        icon: "expand",
        tags: ["Scalable design", "Room to grow"],
        description: "A solid architecture lets your software handle more users, more data and new features as your business grows.",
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
        heading: "Start With the Problem, Not the Code",
        description: "We define your problem, users and goals first, ensuring every feature delivers real value.",
      },
      {
        title: "Map Your Processes",
        label: "Understand the work",
        heading: "Design Around How You Work",
        description: "We review your workflows, users and data to identify where software can save time and add value.",
      },
      {
        title: "Define the First Release",
        label: "Keep it focused",
        heading: "Launch Lean, Then Grow",
        description: "We prioritise essential features to keep your first version affordable, launch faster and expand as needed.",
      },
      {
        title: "See It Before We Build It",
        label: "Test early",
        heading: "Click Through Your Software First",
        description: "Test interactive prototypes before development, making changes easier and less costly.",
      },
      {
        title: "Agree a Written Estimate",
        label: "No surprises",
        heading: "A Clear Scope, Timeline and Price",
        description: "Get a clear written scope, timeline and cost upfront, with no unexpected surprises.",
      },
    ],
    included: {
      title: "What Our Discovery Covers",
      items: [
        "Business problem and success measures",
        "Users, roles and permissions",
        "Current processes and pain points",
        "Existing systems and integrations",
        "Security, hosting and architecture",
        "Scope, timeline and written estimate",
      ],
    },
  } satisfies Page["expectations"],

  projects: {
    title: "Software We Have Built",
  } satisfies Page["projects"],

  process: {
    title: "Our 6-Step Process",
    steps: [
      {
        title: "Discovery and Scoping",
        description: "We define the problem, the users and a realistic first release, then agree with a clear scope.",
        image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" },
      },
      {
        title: "Strategy and Architecture",
        description: "We plan the system, database, security, and integrations, so the software is stable now and scalable later.",
        image: { src: "/assets/images/shared/process/strategy-architecture.webp", alt: "Team mapping out a software architecture" },
      },
      {
        title: "UX/UI Design",
        description:
          "We turn your workflows into wireframes and interactive prototypes that you can click through and approve before development starts.",
        image: { src: "/assets/images/shared/blog/app-development-customer-engagement.webp", alt: "Designer arranging wireframes on a glass wall" },
      },
      {
        title: "Agile Development",
        description:
          "Work is delivered in short sprints. You see working features regularly, so feedback is built in and problems surface early.",
        image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people working on designs and code across several monitors" },
      },
      {
        title: "Testing and Quality Assurance",
        description: "We test functionality, speed, security and compatibility, and check how the software handles real-world use.",
        image: { src: "/assets/images/shared/process/testing-quality-assurance.webp", alt: "Developer reviewing test results across several monitors" },
      },
      {
        title: "Launch, Support and Maintenance",
        description: "We deploy to secure hosting, train your team where needed, and stay on for updates, monitoring and improvements.",
        image: { src: "/assets/images/shared/process/launch-support-maintenance.webp", alt: "Team supporting software after launch" },
      },
    ],
  } satisfies Page["process"],

  stack: {
    title: "Our Software Technology Stack",
    description: "We choose tools to fit your project, not the other way round. These are the technologies we use most.",
    groups: [
      { title: "Front-End", icon: "layers", tools: ["React", "Next.js", "TypeScript", "HTML", "CSS"] },
      { title: "Back-End", icon: "server", tools: ["Node.js", "Laravel", "PHP", "Python"] },
      { title: "APIs and Integrations", icon: "plug", tools: ["REST and GraphQL APIs", "webhooks", "third-party integrations"] },
      { title: "Databases", icon: "database", tools: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
      { title: "Mobile", icon: "layers", tools: ["Flutter", "React Native", "Kotlin", "Swift"] },
      { title: "Cloud and Deployment", icon: "aws", tools: ["AWS", "Google Cloud", "Docker", "CI/CD pipelines"] },
      { title: "Authentication and Security", icon: "microchip", tools: ["role-based access", "single sign-on", "encryption"] },
      { title: "Automation and Reporting", icon: "server", tools: ["workflow automation", "scheduled jobs", "dashboards and reports"] },
    ],
  } satisfies Page["stack"],

  whyUs: {
    title: "Why Hobart Businesses Choose Us",
    description: "Real people, real accountability, and a team that is a short drive away.",
    image: { src: "/assets/images/shared/stats/hobart-waterfront.webp", alt: "Hobart waterfront" },
    mobileImage: { src: "/assets/images/shared/stats/hobart-waterfront-mobile.webp", alt: "Hobart waterfront and kunanyi / Mount Wellington" },
    reasons: [
      {
        title: "Local and Accountable",
        description:
          "We are based in Hobart, so you can meet the people building your software. We also work with clients across Tasmania and Australia, in person or online.",
      },
      {
        title: "Honest Advice",
        description:
          "We recommend what suits your goals and budget. If an existing tool solves your problem, we'll tell you before you invest in a custom build.",
      },
      {
        title: "One Team, Whole Solution",
        description: "Software, web, mobile, hosting and ongoing technical support all in one place, with plain-English communication.",
      },
    ],
  } satisfies Page["overview"],

  tasmanianBusinesses: {
    title: "Custom Software for Tasmanian Businesses",
    items: [
      {
        title: "Business Management Systems",
        description: "Central systems for customers, jobs, quotes, invoicing and reporting, tailored to your operations.",
      },
      {
        title: "Workflow Automation",
        description: "Replace spreadsheets, paper forms, and repeated data entry with automated processes that save hours every week.",
      },
      {
        title: "Booking and Scheduling",
        description: "Booking, rostering and scheduling tools for tourism, health, hospitality, and service businesses.",
      },
      {
        title: "Inventory and Supply Chain",
        description: "Stock tracking, ordering, and traceability for retailers, producers, and suppliers.",
      },
      {
        title: "System Integration",
        description: "Connect accounting, CRM, payment and other systems, so your data flows without double handling.",
      },
      {
        title: "Legacy Software Modernization",
        description: "Upgrade or replace outdated systems with secure, modern software that your team can rely on.",
      },
    ],
  } satisfies Page["capabilities"],

  // TODO: add a review from a custom software client if one is available.
  reviewsTitle: "What Our Clients Say",

  faqTitle: "Frequently Asked Questions",

  faqs: [
    {
      q: "What is custom software development?",
      a: "It means designing and building software specifically for your business, so it matches your processes and goals instead of forcing you to adapt to generic, off-the-shelf tools.",
    },
    {
      q: "How much does custom software cost in Hobart?",
      a: "Cost depends on features, user roles, integrations, and complexity. A focused tool costs far less than a large multi-user system. We provide a written estimate after discovery.",
    },
    {
      q: "How long does it take to build custom software?",
      a: "A focused first version often takes a few months, while larger or more complex systems take longer. We give you a realistic timeline once the scope is agreed.",
    },
    {
      q: "Can you integrate custom software with my existing systems?",
      a: "Yes. We connect your software to accounting, CRM, payment, email and other tools through secure APIs, so data flows between systems without double entry.",
    },
    {
      q: "Do you provide support and maintenance after launch?",
      a: "Yes. We offer monitoring, backups, security updates, maintenance and ongoing improvements, so your software stays secure, fast and up to date.",
    },
  ] satisfies Faq[],

  cta: {
    title: "Ready to Build Software That Fits Your Business?",
    description: "Share your challenge and we'll give you practical, honest advice on the best way to solve it with software.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let's Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  } satisfies Page["enquiry"],
};
