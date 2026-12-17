import type { Faq } from "../types";
import type { ServicePageContent } from "./types";

type Page = ServicePageContent;

export const websiteDevelopment = {
  meta: {
    title: "Website Development Hobart | IT Services Hobart",
    description:
      "Custom business and eCommerce websites for Tasmanian businesses, designed around your goals, optimised for search and supported by a local Hobart team.",
  },

  hero: {
    title: "Website Development: Fast, Custom Websites That Win You Customers",
    tagline: "Websites built to look sharp, load fast and bring in enquiries.",
    description:
      "We build custom business and eCommerce websites for Tasmanian businesses, designed around your goals, optimised for search and supported by a local team.",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  } satisfies Page["hero"] & { title: string },

  // The copy doc has no trust strip for this page; these are the site-wide facts from the iOS page, minus the iOS-specific one.
  trust: [
    "Hobart-based team",
    "Operating in Tasmania since 2018",
    "8+ years of IT experience",
    "WordPress, Shopify and custom builds",
    "Local, in-person support",
  ],

  whyInvest: {
    title: "Why Invest in a Professionally Built Website?",
    description:
      "Your website is often the first impression customers get, and a custom build turns that first impression into leads and sales.",
    items: [
      {
        title: "A Strong First Impression",
        icon: "star",
        tags: ["Custom design", "Brand trust"],
        description: "A clean, professional design builds trust in seconds and sets you apart from competitors.",
      },
      {
        title: "Built to Be Found",
        icon: "search",
        tags: ["SEO-ready", "Local search"],
        description: "Clean code, fast loading and a search-friendly structure help customers find you on Google.",
      },
      {
        title: "Fast on Every Device",
        icon: "gauge",
        tags: ["Mobile-first", "Fast loading"],
        description:
          "Your site looks and works properly on phones, tablets and desktops, so no visitor is lost to a poor experience.",
      },
      {
        title: "Designed to Convert",
        icon: "funnel",
        tags: ["Clear calls to action", "Easy enquiries"],
        description: "Clear calls to action, simple forms and easy navigation turn visitors into enquiries and sales.",
      },
      {
        title: "Easy to Manage",
        icon: "sliders",
        tags: ["Simple CMS", "Self-service edits"],
        description: "Update pages, products and blog posts, without needing a developer for every change.",
      },
      {
        title: "Secure and Scalable",
        icon: "shieldCheck",
        tags: ["Secure hosting", "Room to grow"],
        description:
          "Secure hosting, regular backups and a solid foundation let your site grow as your business does.",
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
        heading: "Start With Why, Not Pages",
        description:
          "We begin with what the website must achieve for your business, who it is for, and how success is measured. Every page and feature then has a reason to exist.",
      },
      {
        title: "Map Your Content",
        label: "Plan the structure",
        heading: "Organise Before You Design",
        description:
          "We plan your pages, menus and content before designing, creating a user-friendly structure that’s easy for Google to understand.",
      },
      {
        title: "Choose the Right Platform",
        label: "Pick the right tools",
        heading: "The Right Platform for Your Business",
        description:
          "WordPress, WooCommerce, Shopify or custom development—we choose the right fit for your needs, budget and growth.",
      },
      {
        title: "See It Before We Build It",
        label: "Test early",
        heading: "Approve the Design First",
        description:
          "You review design mock-ups of your key pages before development starts. Changes are quick and inexpensive at this stage, and much harder once the site is built.",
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
        "Target customers and their needs",
        "Page structure and key content",
        "Platform and feature requirements",
        "SEO and tracking requirements",
        "Scope, timeline and written estimate",
      ],
    },
  } satisfies Page["expectations"],

  projects: {
    title: "Websites We Have Built",
  } satisfies Page["projects"],

  process: {
    title: "Our 6-Step Process",
    steps: [
      {
        title: "Discovery and Scoping",
        description: "We learn about your business, customers, and goals, then define a clear scope for the site.",
        image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" },
      },
      {
        title: "Strategy and Structure",
        description: "We plan your sitemap, content and platform, so every page supports a business goal.",
        image: { src: "/assets/images/shared/process/strategy-architecture.webp", alt: "Team mapping out a website's structure" },
      },
      {
        title: "UX/UI Design",
        description:
          "We design your key pages with your brand in mind and share them for approval before any code is written.",
        image: { src: "/assets/images/shared/blog/app-development-customer-engagement.webp", alt: "Designer arranging page wireframes on a glass wall" },
      },
      {
        title: "Development",
        description:
          "We build your site to be fast, secure and mobile-friendly, and connect to forms, payments and other tools you need.",
        image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people working on designs and code across several monitors" },
      },
      {
        title: "Testing and SEO Setup",
        description:
          "We test on real devices and browsers, check speed and security, and set up the SEO and tracking foundations before launch.",
        image: { src: "/assets/images/shared/process/testing-quality-assurance.webp", alt: "Developer reviewing test results across several monitors" },
      },
      {
        title: "Launch, Support and Maintenance",
        description:
          "We launch your site smoothly, then stay on for updates, backups, security and improvements as your business grows.",
        image: { src: "/assets/images/shared/process/launch-support-maintenance.webp", alt: "Team supporting a website after launch" },
      },
    ],
  } satisfies Page["process"],

  stack: {
    title: "Our Website Technology Stack",
    description: "We choose tools to fit your goals, not the other way round. These are the technologies we use most.",
    groups: [
      { title: "CMS", icon: "layers", tools: ["WordPress", "headless CMS options"] },
      { title: "E-Commerce", icon: "plug", tools: ["WooCommerce", "Shopify"] },
      { title: "Front-End", icon: "layers", tools: ["HTML", "CSS", "JavaScript", "React", "Next.js"] },
      { title: "Back-End", icon: "server", tools: ["PHP", "Laravel", "Node.js"] },
      { title: "Databases", icon: "database", tools: ["MySQL", "PostgreSQL", "MongoDB"] },
      { title: "Hosting and Deployment", icon: "aws", tools: ["AWS", "Google Cloud", "managed hosting", "CI/CD pipelines"] },
      { title: "Integration", icon: "plug", tools: ["Stripe", "PayPal", "CRMs", "booking and email tools", "Google Analytics"] },
      { title: "SEO and Performance", icon: "microchip", tools: ["Core Web Vitals optimisation", "schema markup", "caching and CDN"] },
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
          "We are based in Hobart, so you can meet the people building your website. We also work with clients across Tasmania and Australia, in person or online.",
      },
      {
        title: "Honest Advice",
        description:
          "We recommend what suits your goals and budget, not the most expensive option. If a template-based site is enough, we'll tell you.",
      },
      {
        title: "One Team, Whole Solution",
        description:
          "Website, hosting, mobile apps, digital marketing and ongoing technical support all in one place, with plain-English communication.",
      },
    ],
  } satisfies Page["overview"],

  tasmanianBusinesses: {
    title: "Websites for Tasmanian Businesses",
    items: [
      { title: "Tourism and Hospitality", description: "Booking-ready sites for accommodation, tours, venues and restaurants." },
      { title: "Retail and E-Commerce", description: "Online stores with secure checkout, stock management and easy product updates." },
      { title: "Trades and Local Services", description: "Lead-generating sites with quote forms, service pages and local search visibility." },
      {
        title: "Health and Professional Services",
        description:
          "Trust-building sites for clinics, practitioners, accountants and law firms, with online booking and enquiry forms.",
      },
      { title: "Food, Agriculture and Producers", description: "Sites that showcase your story and products, with direct online ordering where it suits." },
      { title: "Startups and Not-for-Profits", description: "Cost-effective sites that launch quickly and can grow as your organisation does." },
    ],
  } satisfies Page["capabilities"],

  // TODO: add a review from a website client if one is available.
  reviewsTitle: "What Our Clients Say",

  faqTitle: "Frequently Asked Questions",

  faqs: [
    {
      q: "How much does a custom website cost in Hobart?",
      a: "Cost depends on the number of pages, design complexity, features, and whether you need e-commerce. A simple business site costs far less than a custom online store. We provide a written estimate after discovery.",
    },
    {
      q: "How long does it take to build a website?",
      a: "A focused business website often takes a few weeks, while larger or e-commerce sites take longer. We give you a realistic timeline once the scope is agreed.",
    },
    {
      q: "Which platform should I choose: WordPress, Shopify or Custom?",
      a: "WordPress suits most business and content-driven sites, Shopify and WooCommerce suit online stores, and a custom build suits unique features or complex needs. We recommend one after a short conversation about your goals.",
    },
    {
      q: "Will my website be mobile-friendly and optimised for Google?",
      a: "Yes. Every site we build is responsive and fast, with a search-friendly structure, clean code and the SEO foundations in place at launch.",
    },
    {
      q: "Do you provide hosting and support after launch?",
      a: "Yes. We offer hosting, backups, security updates, maintenance and ongoing improvements, so your site stays fast, secure and up to date.",
    },
  ] satisfies Faq[],

  cta: {
    title: "Ready to Build a Website That Works for You?",
    description:
      "Share your goals and we'll give you practical, honest advice on the best way to bring your website to life.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let's Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  } satisfies Page["enquiry"],
};
