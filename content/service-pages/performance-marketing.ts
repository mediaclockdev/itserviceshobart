// Written from the Digital Marketing page's PPC copy. TODO: check with the client.

import type { SubServicePageContent } from "./types";

export const performanceMarketing: SubServicePageContent = {
  name: "Performance Marketing",

  meta: {
    title: "Performance Marketing Hobart | Google Ads & PPC | IT Services Hobart",
    description:
      "Performance marketing in Hobart. Google Ads, Meta and LinkedIn campaigns managed for leads and return on spend, by a local Tasmanian team.",
  },

  hero: {
    title: "Performance Marketing: Paid Ads Measured on Results",
    tagline:
      "We plan, run and optimise Google, Meta and LinkedIn ad campaigns that put your business in front of ready-to-buy customers, and report on what every dollar returns.",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  },

  trust: ["Hobart-based team", "Operating in Tasmania since 2018", "Google Ads", "Meta & LinkedIn Ads", "Transparent reporting"],

  why: {
    title: "Why Choose Performance Marketing?",
    description:
      "Paid ads deliver visibility from day one, and every click, lead and sale can be tracked back to what you spent.",
    items: [
      {
        title: "Instant Visibility",
        icon: "bolt",
        tags: ["Search ads", "Day-one results"],
        description: "Appear at the top of Google the day your campaign goes live, while SEO builds in the background.",
      },
      {
        title: "Precise Targeting",
        icon: "search",
        tags: ["Location", "Audience", "Intent"],
        description: "Reach people by what they search, where they are and who they are, so budget isn’t wasted.",
      },
      {
        title: "Pay for Results",
        icon: "rocket",
        tags: ["Cost per lead", "ROAS"],
        description: "We optimise for enquiries and sales, not impressions, and cut what doesn’t convert.",
      },
      {
        title: "Full Conversion Tracking",
        icon: "plug",
        tags: ["GA4", "Calls", "Forms"],
        description: "Calls, form submissions and purchases are tracked, so you know exactly what’s working.",
      },
      {
        title: "Better Landing Pages",
        icon: "upload",
        tags: ["CRO", "A/B testing"],
        description: "We improve the pages your ads send people to, so more clicks become customers.",
      },
      {
        title: "Constant Optimisation",
        icon: "refresh",
        tags: ["Bids", "Keywords", "Ad copy"],
        description: "Campaigns are reviewed and refined continually using real-time data.",
      },
    ],
  },

  planning: {
    title: "Planning Before Spending:",
    description: "How We Protect Your Ad Budget",
    scenarios: [
      {
        title: "Define Your Goals",
        label: "How we start",
        heading: "Start With What Success Looks Like",
        description: "We agree what a lead or sale is worth to you, so campaigns are judged on real business results.",
      },
      {
        title: "Set Up Tracking",
        label: "Measure first",
        heading: "No Campaign Without Tracking",
        description: "We set up conversion tracking for calls, forms and purchases before spending a dollar.",
      },
      {
        title: "Choose the Right Channels",
        label: "Right place",
        heading: "Search, Social or Both",
        description: "We recommend Google, Meta or LinkedIn based on where your customers are and how they buy.",
      },
      {
        title: "Start Lean, Then Scale",
        label: "Test early",
        heading: "Prove It Before Growing It",
        description: "We begin with a focused test budget and scale the campaigns that deliver the best return.",
      },
      {
        title: "Agree a Clear Budget",
        label: "No surprises",
        heading: "Ad Spend and Fees in Writing",
        description: "You know exactly what goes to the ad platforms and what our management costs, every month.",
      },
    ],
    included: {
      title: "What Our Campaign Setup Covers",
      items: [
        "Goals and target cost per lead",
        "Keyword and audience research",
        "Conversion tracking setup",
        "Ad copy and creative",
        "Landing page recommendations",
        "Budget plan and reporting schedule",
      ],
    },
  },

  stack: {
    title: "Our Advertising Toolkit",
    description: "The platforms and tools we use to run, track and improve your campaigns.",
    groups: [
      { title: "Search Ads", icon: "bullhorn", tools: ["Google Ads", "Microsoft Ads", "Keyword Planner"] },
      { title: "Social Ads", icon: "share", tools: ["Meta Ads Manager", "LinkedIn Ads"] },
      { title: "Tracking", icon: "chart", tools: ["Google Analytics 4", "Google Tag Manager", "Looker Studio"] },
      { title: "Landing Pages", icon: "layers", tools: ["A/B testing", "Heatmaps", "Conversion optimisation"] },
    ],
  },

  process: {
    title: "Our Performance Marketing Process",
    steps: [
      {
        title: "Discovery & Research",
        description: "We learn your business, customers and competitors, and research keywords and audiences.",
        image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" },
      },
      {
        title: "Strategy & Tracking",
        description: "We plan channels, budgets and targets, and set up conversion tracking.",
        image: { src: "/assets/images/shared/process/strategy-architecture.jpg", alt: "Team mapping out a strategy" },
      },
      {
        title: "Campaign Build & Launch",
        description: "We write the ads, build the campaigns and launch with a focused test budget.",
        image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people working on campaigns across several monitors" },
      },
      {
        title: "Optimise & Scale",
        description: "We refine bids, keywords, audiences and ads, then scale what delivers the best return.",
        image: { src: "/assets/images/shared/process/testing-quality-assurance.jpg", alt: "Reviewing performance results across several monitors" },
      },
      {
        title: "Reporting & Review",
        description: "Monthly reports show spend, leads, cost per lead and return, with clear next steps.",
        image: { src: "/assets/images/shared/process/launch-support-maintenance.jpg", alt: "Team reviewing results together" },
      },
    ],
  },

  industries: {
    title: "Paid Ads for Tasmanian Businesses",
    items: [
      { title: "Trades and Services", description: "Fill your calendar with calls from people who need a job done now." },
      { title: "Tourism and Hospitality", description: "Drive bookings for stays, tours and venues in peak and off-peak seasons." },
      { title: "Retail and eCommerce", description: "Shopping and remarketing campaigns that turn browsers into buyers." },
      { title: "Health and Wellbeing", description: "Bring new patients and clients to your booking page." },
      { title: "Professional Services", description: "LinkedIn and search campaigns that reach decision makers." },
      { title: "Education and Events", description: "Promote enrolments, courses and events to the right audience." },
    ],
  },

  whyUs: {
    title: "Why Hobart Businesses Choose Us",
    description: "Real people, honest reporting and a team that treats your budget like its own.",
    image: { src: "/assets/images/shared/stats/hobart-waterfront.webp", alt: "Hobart waterfront" },
    reasons: [
      {
        title: "Results, Not Vanity Metrics",
        description: "We report on leads, sales and cost per result, not just clicks and impressions.",
      },
      {
        title: "Honest Advice",
        description: "If paid ads aren’t the right fit for your budget or goals, we’ll tell you and suggest what is.",
      },
      {
        title: "One Team, Whole Solution",
        description: "Ads, landing pages, SEO and website changes all in one place, so improvements happen fast.",
      },
    ],
  },

  faqs: [
    {
      q: "How much should I spend on Google Ads?",
      a: "It depends on your industry, competition and goals. We recommend a starting budget after research and scale it once campaigns prove their return.",
    },
    {
      q: "How quickly will I see results?",
      a: "Ads can bring traffic from the first day. Campaigns usually take a few weeks of data and optimisation to reach their best cost per lead.",
    },
    {
      q: "Do I keep ownership of my ad accounts?",
      a: "Yes. Ad accounts are set up in your business’s name, and you keep full access and history.",
    },
    {
      q: "Which platform is best for my business?",
      a: "Google Search suits people actively looking for a service. Meta and LinkedIn suit building awareness and reaching specific audiences. Many businesses use a mix.",
    },
    {
      q: "Is there a lock-in contract?",
      a: "We agree terms upfront in writing. Ask us about flexible month-to-month options.",
    },
  ],

  cta: {
    title: "Ready to Turn Ad Spend Into Enquiries?",
    description: "Get a free review of your current campaigns, or a plan for your first one.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let’s Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  },
};
