import type { Faq } from "../types";
import type { ServicePageContent } from "./types";

type Page = ServicePageContent;

export const ecommerceDevelopment = {
  meta: {
    title: "eCommerce Development Hobart | IT Services Hobart",
    description:
      "Custom eCommerce websites for Tasmanian businesses, designed for easy shopping, simple management and business growth, backed by local Hobart support.",
  },

  hero: {
    title: "eCommerce Development: Online Stores Built to Sell",
    tagline: "Fast, secure online stores that turn browsers into buyers.",
    description:
      "We build custom eCommerce websites for Tasmanian businesses, designed for easy shopping, simple management and business growth, backed by local support.",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  } satisfies Page["hero"] & { title: string },

  // The copy doc has no trust strip for this page; these are the site-wide facts used on the Website Development page.
  trust: [
    "Hobart-based team",
    "Operating in Tasmania since 2018",
    "8+ years of IT experience",
    "WooCommerce, Shopify and custom builds",
    "Local, in-person support",
  ],

  whyInvest: {
    title: "Why Invest in a Custom eCommerce Store?",
    description:
      "A well-built eCommerce store sells around the clock, and every detail, from page speed to checkout, affects how much you earn.",
    items: [
      {
        title: "Sell 24/7",
        icon: "/assets/icons/ecommerce/sell-24-7.svg",
        tags: ["Always open", "Wider reach"],
        description:
          "Your shop stays open for customers across Tasmania and Australia, even when your physical doors are closed.",
      },
      {
        title: "Designed to Convert",
        icon: "/assets/icons/ecommerce/designed-to-convert.svg",
        tags: ["Easy shopping", "Fewer abandoned carts"],
        description: "Clear product pages, simple navigation and a smooth checkout turn visitors into paying customers.",
      },
      {
        title: "Secure Payments",
        icon: "/assets/icons/ecommerce/secure-payments.svg",
        tags: ["Stripe and PayPal", "Safe checkout"],
        description: "Trusted payment gateways and secure checkout protect your customers and build confidence to buy.",
      },
      {
        title: "Easy to Manage",
        icon: "/assets/icons/ecommerce/easy-to-manage.svg",
        tags: ["Simple admin", "Stock control"],
        description: "Add products, update prices, manage stock and process orders from one simple dashboard.",
      },
      {
        title: "Fast on Every Device",
        icon: "/assets/icons/ecommerce/fast-on-every-device.svg",
        tags: ["Mobile-first", "Fast loading"],
        description:
          "Your store loads quickly and works properly on phones, tablets and desktops, where most shoppers browse.",
      },
      {
        title: "Built to Grow",
        icon: "/assets/icons/ecommerce/built-to-grow.svg",
        tags: ["Scalable design", "Room to grow"],
        description:
          "Add more products, new payment methods, shipping options and marketing tools as your sales increase.",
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
        heading: "Start With Sales Goals, Not Features",
        description:
          "We understand your goals, customers and success measures before building features that deliver real value.",
      },
      {
        title: "Map Products and Shipping",
        label: "Plan the catalogue",
        heading: "Organise Before You Design",
        description:
          "We plan your product categories, variations, shipping rules and tax settings before design begins. A clear structure makes the store easier to shop and easier to manage.",
      },
      {
        title: "Choose the Right Platform",
        label: "Pick the right tools",
        heading: "The Right Platform for Your Store",
        description:
          "WooCommerce, Shopify or a fully custom build, we recommend what fits your products, budget and growth plans. You never pay for the technology you don't need.",
      },
      {
        title: "See It Before We Build It",
        label: "Test early",
        heading: "Approve the Shopping Experience First",
        description:
          "You review design mock-ups of your key pages, from the home page to checkout, before development starts. Changes are quick and inexpensive at this stage, and much harder once the store is built.",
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
        "Sales goals and success measures",
        "Customers and buying journey",
        "Product catalogue and variations",
        "Payments, shipping and tax",
        "Integrations and platform choice",
        "Scope, timeline and written estimate",
      ],
    },
  } satisfies Page["expectations"],

  process: {
    title: "Our 6-Step Process",
    steps: [
      {
        title: "Discovery and Scoping",
        description: "We learn about your business, products, and customers, then define a clear scope for the store.",
        image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" },
      },
      {
        title: "Strategy and Structure",
        description:
          "We plan your catalogue, checkout flow, platform, and integrations, so every part of the store supports a sale.",
        image: { src: "/assets/images/shared/process/strategy-architecture.webp", alt: "Team mapping out an online store's structure" },
      },
      {
        title: "UX/UI Design",
        description:
          "We design your key pages with your brand in mind and share them for approval before any code is written.",
        image: { src: "/assets/images/shared/blog/app-development-customer-engagement.webp", alt: "Designer arranging page wireframes on a glass wall" },
      },
      {
        title: "Development and Integration",
        description:
          "We build your store to be fast, secure and mobile-friendly, and connect payments, shipping, inventory and accounting tools.",
        image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people working on designs and code across several monitors" },
      },
      {
        title: "Testing and SEO Setup",
        description:
          "We test checkout, payments and performance on real devices, and put the SEO and tracking foundations in place before launch.",
        image: { src: "/assets/images/shared/process/testing-quality-assurance.webp", alt: "Developer reviewing test results across several monitors" },
      },
      {
        title: "Launch, Support and Maintenance",
        description:
          "We launch your store smoothly, then stay on for updates, backups, security and improvements as your sales grow.",
        image: { src: "/assets/images/shared/process/launch-support-maintenance.webp", alt: "Team supporting an online store after launch" },
      },
    ],
  } satisfies Page["process"],

  stack: {
    title: "Our eCommerce Technology Stack",
    description: "We choose tools to fit your store, not the other way round. These are the technologies we use most.",
    groups: [
      { title: "eCommerce Platforms", icon: "/assets/icons/ecommerce/ecommerce-platforms.svg", tools: ["WooCommerce", "Shopify", "custom builds"] },
      { title: "CMS", icon: "/assets/icons/ecommerce/cms.svg", tools: ["WordPress", "headless CMS options"] },
      { title: "Front-End", icon: "/assets/icons/ecommerce/front-end.svg", tools: ["HTML", "CSS", "JavaScript", "React", "Next.js"] },
      { title: "Back-End", icon: "/assets/icons/ecommerce/back-end.svg", tools: ["PHP", "Laravel", "Node.js"] },
      { title: "Databases", icon: "/assets/icons/ecommerce/databases.svg", tools: ["MySQL", "PostgreSQL", "MongoDB"] },
      { title: "Payments", icon: "/assets/icons/ecommerce/payments.svg", tools: ["Stripe", "PayPal", "Apple Pay", "Google Pay", "Afterpay"] },
      {
        title: "Shipping and Operations",
        icon: "/assets/icons/ecommerce/shipping-and-operations.svg",
        tools: ["Australia Post", "shipping calculators", "inventory and accounting integrations"],
      },
      {
        title: "Hosting and Performance",
        icon: "/assets/icons/ecommerce/hosting-and-performance.svg",
        tools: ["AWS", "managed hosting", "CDN", "caching", "Core Web Vitals optimisation"],
      },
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
          "We are based in Hobart, so you can meet the people building your store. We also work with clients across Tasmania and Australia, in person or online.",
      },
      {
        title: "Honest Advice",
        description:
          "We recommend what suits your products and budget. If a simple hosted store is enough, we'll tell you before you invest in a custom build.",
      },
      {
        title: "One Team, Whole Solution",
        description:
          "Store, hosting, mobile apps, digital marketing and ongoing technical support all in one place, with plain-English communication.",
      },
    ],
  } satisfies Page["overview"],

  tasmanianBusinesses: {
    title: "Online Stores for Tasmanian Businesses",
    items: [
      {
        title: "Retail and Boutiques",
        description: "Beautiful online shops with easy product updates, gift cards and click-and-collect.",
      },
      {
        title: "Food, Drink and Producers",
        description:
          "Stores for Tasmanian produce, wine, spirits and gourmet goods, with local delivery and interstate shipping.",
      },
      {
        title: "Tourism and Experiences",
        description: "Sell tours, vouchers, tickets and souvenirs online, with booking-ready checkout.",
      },
      {
        title: "Wholesale and B2B",
        description: "Trade accounts, bulk pricing, and repeat ordering for suppliers and distributors.",
      },
      {
        title: "Health, Wellbeing and Beauty",
        description: "Online sales of products, memberships, and subscriptions with secure payments.",
      },
      {
        title: "Startups and Makers",
        description: "A lean first store to test your product with real customers, ready to grow with you.",
      },
    ],
  } satisfies Page["capabilities"],

  // TODO: add a review from an online store client if one is available.
  reviewsTitle: "What Our Clients Say",

  faqTitle: "Frequently Asked Questions",

  faqs: [
    {
      q: "How much does an eCommerce website cost in Hobart?",
      a: "Cost depends on the number of products, design complexity, integrations, and platforms. A small store costs far less than a large custom build. We provide a written estimate after discovery.",
    },
    {
      q: "How long does it take to build an online store?",
      a: "A focused store often takes a few weeks to a couple of months, while larger stores with custom features take longer. We give you a realistic timeline once the scope is agreed.",
    },
    {
      q: "Should I choose WooCommerce, Shopify or a custom build?",
      a: "WooCommerce suits flexible WordPress-based stores; Shopify suits a fast, hosted setup, and custom build suits unique requirements. We recommend one after a short conversation about your products and goals.",
    },
    {
      q: "Can you connect my store to payments, shipping and accounting?",
      a: "Yes. We integrate trusted payment gateways, shipping providers such as Australia Post, and inventory and accounting tools, so orders flow smoothly without double entry.",
    },
    {
      q: "Do you provide hosting, security and support after launch?",
      a: "Yes. We offer secure hosting, backups, security updates, maintenance and ongoing improvements, so your store stays fast, safe and up to date.",
    },
  ] satisfies Faq[],

  cta: {
    title: "Ready to Launch Your Online Store?",
    description:
      "Share your products and goals and we'll give you practical, honest advice on the best way to start selling online.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let's Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  } satisfies Page["enquiry"],
};
