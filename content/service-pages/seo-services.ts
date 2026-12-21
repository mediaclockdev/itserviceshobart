// Written from the Digital Marketing page's SEO copy. TODO: check with the client.

import type { SubServicePageContent } from "./types";

export const seoServices: SubServicePageContent = {
  name: "SEO Services",

  meta: {
    title: "SEO Services Hobart | IT Services Hobart",
    description:
      "SEO services in Hobart. Local SEO, technical fixes and content that help Tasmanian businesses rank higher on Google and win more enquiries.",
  },

  hero: {
    title: "SEO Services: Get Found by Customers Searching in Hobart",
    tagline:
      "We help Tasmanian businesses rank higher on Google and in local map results, attracting organic, high-intent traffic that turns into enquiries.",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  },

  trust: ["Hobart-based team", "Operating in Tasmania since 2018", "Local SEO specialists", "Monthly performance reports", "No lock-in contracts"],

  why: {
    title: "Why Invest in SEO?",
    description:
      "Customers search before they buy. SEO puts your business in front of them at the moment they’re looking, without paying for every click.",
    items: [
      {
        title: "High-Intent Traffic",
        icon: "search",
        tags: ["Organic search", "Ready to buy"],
        description: "Reach people actively searching for what you offer, not people scrolling past an ad.",
      },
      {
        title: "Local Visibility",
        icon: "mapPin",
        tags: ["Google Maps", "Business Profile"],
        description: "Show up in the map pack and “near me” searches across Hobart and Tasmania.",
      },
      {
        title: "Lasting Results",
        icon: "trendingUp",
        tags: ["Compounding growth", "Lower cost per lead"],
        description: "Rankings keep working after the work is done, so your cost per lead falls over time.",
      },
      {
        title: "A Faster, Healthier Website",
        icon: "gauge",
        tags: ["Technical SEO", "Core Web Vitals"],
        description: "Fixing speed, structure and indexing problems helps both search engines and visitors.",
      },
      {
        title: "Content That Builds Trust",
        icon: "fileText",
        tags: ["Service pages", "Blogs"],
        description: "Helpful, well-targeted pages answer customers’ questions and establish your authority.",
      },
      {
        title: "Clear Measurement",
        icon: "barChart",
        tags: ["GA4", "Search Console"],
        description: "We track rankings, traffic and enquiries, so you can see exactly what SEO is delivering.",
      },
    ],
  },

  planning: {
    title: "Research Before Rankings:",
    description: "How We Plan Your SEO",
    scenarios: [
      {
        title: "Understand Your Market",
        label: "How we start",
        heading: "Start With Your Customers",
        description:
          "We learn who your customers are, where you serve and what they search for, so every keyword we target has a real chance of bringing in business.",
      },
      {
        title: "Audit Your Website",
        label: "Find the gaps",
        heading: "Fix What’s Holding You Back",
        description:
          "We check speed, mobile usability, indexing, structure and existing content, then prioritise the fixes with the biggest impact.",
      },
      {
        title: "Study Your Competitors",
        label: "Know the field",
        heading: "See Who Ranks and Why",
        description:
          "We analyse the businesses outranking you to find the keywords, content and links you’re missing.",
      },
      {
        title: "Plan Your Content",
        label: "Target the right pages",
        heading: "One Page for Every Search That Matters",
        description:
          "We map keywords to pages, improve what you have and plan new content where there are gaps.",
      },
      {
        title: "Agree Goals and Reporting",
        label: "No surprises",
        heading: "Clear Targets From Day One",
        description:
          "You receive a written plan with priorities, timelines and the measures we’ll report on each month.",
      },
    ],
    included: {
      title: "What Our SEO Audit Covers",
      items: [
        "Keyword and search intent research",
        "Technical and speed audit",
        "On-page content review",
        "Google Business Profile check",
        "Competitor and backlink analysis",
        "Prioritised action plan",
      ],
    },
  },

  stack: {
    title: "Our SEO Toolkit",
    description: "Industry-standard tools to research, fix and measure your search performance.",
    groups: [
      { title: "Analytics", icon: "chart", tools: ["Google Analytics 4", "Google Search Console", "Looker Studio"] },
      { title: "Research", icon: "layers", tools: ["SEMrush", "Ahrefs", "Google Keyword Planner"] },
      { title: "Technical", icon: "server", tools: ["Screaming Frog", "PageSpeed Insights", "Schema markup"] },
      { title: "Local", icon: "share", tools: ["Google Business Profile", "Bing Places", "Local directories"] },
    ],
  },

  process: {
    title: "Our SEO Process",
    steps: [
      {
        title: "Discovery & Audit",
        description: "We review your website, rankings and competitors to find the biggest opportunities.",
        image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" },
      },
      {
        title: "Strategy & Keyword Plan",
        description: "We choose the keywords to target and map them to the right pages on your site.",
        image: { src: "/assets/images/shared/process/strategy-architecture.webp", alt: "Team mapping out a strategy" },
      },
      {
        title: "On-Page & Technical Fixes",
        description: "We improve speed, structure, metadata and content so search engines understand your site.",
        image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people working on a website across several monitors" },
      },
      {
        title: "Content & Local Authority",
        description: "We create helpful content, strengthen your Google Business Profile and build local citations.",
        image: { src: "/assets/images/shared/process/launch-support-maintenance.webp", alt: "Team working on content together" },
      },
      {
        title: "Reporting & Improvement",
        description: "Monthly reports show rankings, traffic and enquiries, and guide the next round of work.",
        image: { src: "/assets/images/shared/process/testing-quality-assurance.webp", alt: "Reviewing performance results across several monitors" },
      },
    ],
  },

  industries: {
    title: "SEO for Tasmanian Businesses",
    items: [
      { title: "Trades and Services", description: "Rank for the jobs you want in the suburbs you cover." },
      { title: "Tourism and Hospitality", description: "Get found by visitors planning trips, stays and meals in Tasmania." },
      { title: "Retail and eCommerce", description: "Bring shoppers to your product pages and online store." },
      { title: "Health and Wellbeing", description: "Help local patients and clients find and book your practice." },
      { title: "Professional Services", description: "Build authority and enquiries for firms and consultants." },
      { title: "Real Estate", description: "Reach buyers, sellers and renters searching your area." },
    ],
  },

  whyUs: {
    title: "Why Hobart Businesses Choose Us",
    description: "Real people, honest reporting and a team that knows the local market.",
    image: { src: "/assets/images/shared/stats/hobart-waterfront.webp", alt: "Hobart waterfront" },
    mobileImage: { src: "/assets/images/shared/stats/hobart-waterfront-mobile.webp", alt: "Hobart waterfront and kunanyi / Mount Wellington" },
    reasons: [
      {
        title: "Local Knowledge",
        description: "We know how Tasmanians search and which local signals help you rank across Hobart and beyond.",
      },
      {
        title: "Honest Advice",
        description: "No guaranteed #1 rankings or vanity metrics. We focus on the traffic and enquiries that grow your business.",
      },
      {
        title: "One Team, Whole Solution",
        description: "Website, SEO, ads and social all in one place, so fixes happen fast without handing work between agencies.",
      },
    ],
  },

  faqs: [
    {
      q: "How long does SEO take to work?",
      a: "Most businesses see meaningful movement in 3–6 months, depending on competition and the state of the website. Technical fixes can show results sooner.",
    },
    {
      q: "Can you guarantee a #1 ranking on Google?",
      a: "No one can honestly guarantee rankings, as Google controls them. We focus on the work that reliably improves visibility and report transparently on progress.",
    },
    {
      q: "What is local SEO?",
      a: "Local SEO helps you appear in map results and “near me” searches. It covers your Google Business Profile, reviews, local citations and location-focused content.",
    },
    {
      q: "Do I need a new website for SEO?",
      a: "Not usually. We can improve most existing websites. If yours has problems that would hold back results, we’ll explain the options honestly.",
    },
    {
      q: "How do you report on results?",
      a: "Monthly reports cover rankings, organic traffic, enquiries and the work completed, in plain English.",
    },
  ],

  cta: {
    title: "Ready to Rank Higher in Hobart?",
    description: "Get a free review of your website and practical advice on where SEO can make the biggest difference.",
    label: "Book Your Free SEO Review",
  },

  enquiry: {
    title: "Let’s Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  },
};
