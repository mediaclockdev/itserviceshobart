import type { Faq } from "../types";
import type { ServicePageContent } from "./types";

type Page = ServicePageContent;

export const webApplicationDevelopment = {
  meta: {
    title: "Web Application Development Hobart | IT Services Hobart",
    description:
      "Custom web applications for Hobart and Tasmanian businesses: portals, booking systems, dashboards and internal tools, with face-to-face local support.",
  },

  hero: {
    title: "Web Application Development: Custom Software That Runs in the Browser",
    tagline: "Secure, scalable web apps that streamline your business.",
    description:
      "We build custom web solutions for Hobart and Tasmanian businesses, including portals, booking systems, dashboards and internal tools. Accessible on any device, with no downloads and face-to-face local support.",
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
    title: "Why Build a Custom Web Application?",
    description:
      "Off-the-shelf software rarely fits the way you work, while a custom web app is built around your processes, your data, and your customers.",
    items: [
      {
        title: "Built Around Your Business",
        icon: "workflow",
        tags: ["Customized workflows", "No wasted features"],
        description:
          "Features and workflows match how your team works, instead of forcing you to adapt to generic software.",
      },
      {
        title: "Access from Anywhere",
        icon: "globe",
        tags: ["Any device", "No installs"],
        description:
          "Your team and customers log in from any browser and any device, with nothing to download or install.",
      },
      {
        title: "Automate Manual Work",
        icon: "refresh",
        tags: ["Less manual work", "Fewer errors"],
        description:
          "Replace spreadsheets, paper forms and repeated data entry with automated processes that save hours every week.",
      },
      {
        title: "Connected to Your Tools",
        icon: "link",
        tags: ["API integrations", "One source of truth"],
        description:
          "Link your app to payments, accounting, CRM, email and other systems, so your data flows without copy-and-paste.",
      },
      {
        title: "Secure and Controlled",
        icon: "lock",
        tags: ["User roles", "Data protection"],
        description: "Role-based access, encrypted data and regular backups keep sensitive information protected.",
      },
      {
        title: "Ready to Scale",
        icon: "expand",
        tags: ["Scalable design", "Room to grow"],
        description:
          "A solid architecture lets your app handle more users, more data and new features as your business grows.",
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
          "We identify your goals, users and success measures first, ensuring every feature serves a clear purpose.",
      },
      {
        title: "Map Your Workflows",
        label: "Understand the process",
        heading: "Design Around How You Work",
        description:
          "We assess your workflows, user roles and data to identify time-saving opportunities and ensure the right solution is built from the start.",
      },
      {
        title: "Define the First Release",
        label: "Keep it focused",
        heading: "Launch Lean, Then Grow",
        description:
          "We prioritise essential features to keep your first release affordable, gather user feedback early and expand as your needs grow.",
      },
      {
        title: "See It Before We Build It",
        label: "Test early",
        heading: "Click Through Your App First",
        description:
          "We create interactive prototypes so you can test key screens and refine designs before development, saving time and costs.",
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
        "Business problem and success measures",
        "Users, roles and permissions",
        "Core workflows and must-have features",
        "Existing systems and integrations",
        "Security, hosting and architecture",
        "Scope, timeline and written estimate",
      ],
    },
  } satisfies Page["expectations"],

  projects: {
    title: "Web Applications We Have Built",
  } satisfies Page["projects"],

  process: {
    title: "Our 6-Step Process",
    steps: [
      {
        title: "Discovery and Scoping",
        description: "We define the problem, the users and a realistic first release, then agree to a clear scope.",
        image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" },
      },
      {
        title: "Strategy and Architecture",
        description:
          "We plan the system, database, security and integrations, so the application is stable now and scalable later.",
        image: { src: "/assets/images/shared/process/strategy-architecture.webp", alt: "Team mapping out an application's architecture" },
      },
      {
        title: "UX/UI Design",
        description:
          "We turn workflows into wireframes and interactive prototypes that you can click through and approve before development starts.",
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
        description:
          "We test functionality, speed, security and compatibility across browsers and devices, and check how the app handles real-world loads.",
        image: { src: "/assets/images/shared/process/testing-quality-assurance.webp", alt: "Developer reviewing test results across several monitors" },
      },
      {
        title: "Launch, Support and Maintenance",
        description:
          "We deploy to secure hosting, train your team where needed and stay on for updates, monitoring and improvements.",
        image: { src: "/assets/images/shared/process/launch-support-maintenance.webp", alt: "Team supporting an application after launch" },
      },
    ],
  } satisfies Page["process"],

  stack: {
    title: "Our Web Application Technology Stack",
    description: "We choose tools to fit your application, not the other way round. These are the technologies we use most.",
    groups: [
      { title: "Front-End", icon: "layers", tools: ["React", "Next.js", "TypeScript", "HTML", "CSS"] },
      { title: "Back-End", icon: "server", tools: ["Node.js", "Laravel", "PHP", "Python"] },
      { title: "APIs", icon: "plug", tools: ["REST and GraphQL APIs", "webhooks", "third-party integrations"] },
      { title: "Databases", icon: "database", tools: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
      { title: "Authentication and Security", icon: "microchip", tools: ["role-based access", "single sign-on", "encryption"] },
      { title: "Cloud and Deployment", icon: "aws", tools: ["AWS", "Google Cloud", "Docker", "CI/CD pipelines"] },
      { title: "Integration", icon: "plug", tools: ["Stripe", "PayPal", "CRMs", "accounting and email tools", "Google Maps"] },
      { title: "Progressive Web Apps", icon: "layers", tools: ["installable, offline-capable web apps for mobile users"] },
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
          "We are based in Hobart, so you can meet the people building your application. We also work with clients across Tasmania and Australia, in person or online.",
      },
      {
        title: "Honest Advice",
        description:
          "We recommend what suits your goals and budget. If an existing tool or a simpler website solves your problem, we'll tell you before you invest in a custom build.",
      },
      {
        title: "One Team, Whole Solution",
        description:
          "Web apps, websites, mobile apps, hosting and ongoing technical support all in one place, with plain-English communication.",
      },
    ],
  } satisfies Page["overview"],

  tasmanianBusinesses: {
    title: "Web Applications for Tasmanian Businesses",
    items: [
      {
        title: "Booking and Scheduling",
        description: "Online booking, calendars and reminders for tourism, health, hospitality and service businesses.",
      },
      {
        title: "Customer and Client Portals",
        description: "Secure logins where customers view orders, documents, invoices and project progress.",
      },
      {
        title: "Operations and Job Management",
        description: "Quoting, job tracking, staff scheduling and reporting for trades and field service teams.",
      },
      {
        title: "Inventory and Order Management",
        description: "Stock tracking, ordering and fulfilment tools for retailers, producers and suppliers.",
      },
      {
        title: "Dashboards and Reporting",
        description: "Live data from your systems, shown in clear dashboards that support better decisions.",
      },
      {
        title: "Startups and New Ventures",
        description: "A lean first version of your platform to test your idea with real users before you invest further.",
      },
    ],
  } satisfies Page["capabilities"],

  // TODO: add a review from a web application client if one is available.
  reviewsTitle: "What Our Clients Say",

  faqTitle: "Frequently Asked Questions",

  faqs: [
    {
      q: "What is a web application?",
      a: "A web application is software that runs in the browser, so users log in from any device without installing anything. Examples include customer portals, booking platforms, dashboards, and internal management tools.",
    },
    {
      q: "How is a web application different from a website?",
      a: "A website mainly presents information. A web application lets users do things: log in, enter data, make bookings, manage records, and interact with your systems. Many projects combine the two.",
    },
    {
      q: "How much does web application development cost in Hobart?",
      a: "Cost depends on features, user roles, integrations, and complexity. A focused tool costs far less than a large multi-user platform. We provide a written estimate after discovery.",
    },
    {
      q: "How long does it take to build a web application?",
      a: "A focused first version often takes a few months, while larger or more complex platforms take longer. We give you a realistic timeline once the scope is agreed.",
    },
    {
      q: "Do you provide hosting, security and support after launch?",
      a: "Yes. We deploy your application to secure hosting and offer monitoring, backups, security updates, maintenance and ongoing improvements as your business grows.",
    },
  ] satisfies Faq[],

  cta: {
    title: "Ready to Build Your Web Application?",
    description: "Share your idea and we'll give you practical, honest advice on the best way to bring it to life.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let's Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  } satisfies Page["enquiry"],
};
