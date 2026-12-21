// Copy from the client's Digital Marketing copy doc.

import type { ServicePageContent } from "./types";

export const digitalMarketing: ServicePageContent = {
  id: "digital-marketing",
  title: "Digital Marketing: Get Found, Get Enquiries, Grow",

  meta: {
    title: "Digital Marketing Hobart | IT Services Hobart",
    description:
      "Local, data-driven digital marketing in Hobart. SEO, Google Ads and social media marketing that bring Tasmanian businesses more leads and customers.",
  },

  hero: {
    tagline: "Local, data-driven marketing that brings Tasmanian businesses more customers",
    description:
      "We plan and run SEO, Google Ads, and social media marketing for businesses, then report on the numbers that matter for leads, conversions and return on spend.",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  },

  overview: {
    eyebrow: "Why Choose IT Services Hobart",
    title: "Why Businesses Choose IT Services Hobart",
    description: "We focus on measurable growth with campaigns customised to your brand, audience and budget.",
    image: {
      src: "/assets/images/shared/stats/hobart-waterfront.webp",
      alt: "Hobart waterfront",
    },
    mobileImage: { src: "/assets/images/shared/stats/hobart-waterfront-mobile.webp", alt: "Hobart waterfront and kunanyi / Mount Wellington" },
    reasons: [
      {
        title: "A Strategy, Not Just a Presence",
        description:
          "Being online is not the same as being found. We build a plan around your market, your customers, and your budget.",
      },
      {
        title: "Local Insight, Proven Methods",
        description:
          "We understand the Hobart and Tasmanian market and combine local knowledge with data and proven channels to deliver campaigns that perform.",
      },
      {
        title: "Measurable Results",
        description:
          "We don't guess. We track traffic, leads, conversions and return on ad spend, and show you the numbers every month.",
      },
    ],
  },

  projects: {
    eyebrow: "Our Recent Work",
    title: "Featured Campaigns",
  },

  offerings: {
    title: "Our Core Digital Marketing Services",
    description:
      "Hobart businesses win customers online when they are easy to find and easy to contact. We cover the digital channels that bring in real enquiries.",
    // TODO: swap in dedicated images for each service.
    items: [
      {
        title: "Search Engine Optimisation (SEO)",
        image: {
          src: "/assets/images/services/digital-marketing/cover.webp",
          alt: "Digital marketing dashboard on a desktop screen and smartphone",
        },
        paragraphs: [
          "Rank higher on Google and in local map results and attract customers who are already searching for services what you offer.",
          "We research keywords and competitors, then optimise your content, website speed, structure and local listings to drive consistent, high-intent traffic.",
        ],
        points: ["Local SEO and Google Business Profile", "Keyword and competitor research", "On-page and technical SEO"],
      },
      {
        title: "Google Ads and PPC",
        image: {
          src: "/assets/images/services/digital-marketing/google-ads-ppc.webp",
          alt: "Marketer reviewing campaign charts across two monitors",
        },
        paragraphs: [
          "Get in front of ready-to-buy customers quickly, with every dollar of ad to spend tracked.",
          "We set up and manage campaigns on Google Ads, Meta and LinkedIn, then refine targeting, bids, ad copy and landing pages using real data. Your budget moves toward what performs.",
        ],
        points: ["Google Search and Display Ads", "Meta and LinkedIn Ads", "Conversion tracking and reporting"],
      },
      {
        title: "Social Media Marketing",
        image: {
          src: "/assets/images/shared/blog/app-development-customer-engagement.webp",
          alt: "Designer arranging content layouts on a glass wall",
        },
        paragraphs: [
          "Build an audience on Facebook, Instagram and LinkedIn that knows, trusts and chooses your business.",
          "From content calendars to posts, short video and paid boosts, we keep your brand active and engaging, so you stay visible between sales.",
        ],
        points: ["Content planning and creation", "Community engagement", "Paid social campaigns"],
      },
    ],
  },

  services: {
    title: "What We Can Do for Your Marketing",
    description:
      "Every campaign is built around your goals and budget. Choose the service that fits where your business is today.",
    items: [
      {
        title: "Search Engine Optimisation",
        icon: "search",
        tags: ["Local SEO", "Keywords", "Technical"],
        description: "Be found by customers searching for your services in Hobart and across Tasmania.",
      },
      {
        title: "Performance Marketing",
        icon: "target",
        tags: ["Google Ads", "Meta Ads", "LinkedIn"],
        description: "Instant visibility through ads that reach people ready to buy.",
      },
      {
        title: "Social Media Marketing",
        icon: "share",
        tags: ["Facebook", "Instagram", "LinkedIn"],
        description: "Grow awareness and engagement with content your audience enjoys.",
      },
      {
        title: "Content Marketing",
        icon: "fileText",
        tags: ["Blogs", "Video", "Creative"],
        description: "Build trust and authority with blogs, video and creative posts that answer your customers' questions.",
      },
      {
        title: "Email Marketing and Automation",
        icon: "mail",
        tags: ["Campaigns", "Automation", "CRM"],
        description: "Nurture leads and brings customers back with campaigns that arrive at the right time.",
      },
      {
        title: "Conversion Optimisation",
        icon: "funnel",
        tags: ["UX", "Calls to action", "A/B testing"],
        description: "Turn more of your existing visitors into enquiries and sales.",
      },
    ],
  },

  expectations: {
    title: "What You Can Expect from Us",
    description: "Every business starts from a different place. Here's how we work with you, depending on yours.",
    scenarios: [
      {
        title: "If you're just getting started online",
        description: "We start with discovery, then recommend the channels that will deliver results soonest for your budget.",
      },
      {
        title: "If you're not showing up on Google",
        description:
          "We audit your website, rankings, and Google Business Profile, then give you a clear, prioritised plan to improve local visibility.",
      },
      {
        title: "If you're spending on ads without results",
        description:
          "We review your campaigns, tracking and landing pages first, then give you an honest view of where budget is being wasted and what to change.",
      },
      {
        title: "If your social media has stalled",
        description: "We build a content plan around your brand and audience, so you post consistently with content people respond to.",
      },
      {
        title: "If you want to grow an established business",
        description: "We combine quick wins from paid ads with long-term growth from SEO and content, and scale what works.",
      },
    ],
    included: {
      title: "What Every Client Gets",
      items: [
        "A named point of contact in Hobart who answers your calls",
        "Plain-English updates, with no jargon and no surprises",
        "A clear roadmap from day one",
        "No budget wasted on unproven tactics",
        "Ongoing optimisation for better results",
        "Detailed monthly performance reports",
      ],
    },
  },

  capabilities: {
    eyebrow: "What We Do",
    title: "Digital Marketing Capabilities",
    items: [
      { title: "Local Search Visibility", description: "Show up on Google and map results when nearby customers search." },
      { title: "Lead-Generating Ads", description: "Google, Meta and LinkedIn campaigns managed to return on spend." },
      { title: "Audience Growth", description: "Social content and campaigns that grow awareness and engagement." },
      { title: "Authority Content", description: "Blogs, videos and posts that build trust before customers contact you." },
      { title: "Customer Nurturing", description: "Email and automation that follow up leads and keep customers coming back." },
      { title: "Clear Reporting", description: "Plain-English reports on traffic, leads, conversions and ROI." },
    ],
  },

  process: {
    eyebrow: "Our Methodology",
    title: "Our Proven Marketing Procedure",
    description:
      "Our approach is built on transparency, analytics, and long-term return. We don't guess, we test, measure and improve.",
    steps: [
      {
        title: "Discovery and Research",
        description:
          "We learn about your business, audience, and competitors. Keyword research, analytics, and market insights show where the best opportunities are.",
        image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" },
      },
      {
        title: "Strategy and Campaign Planning",
        description: "We build a clear plan across SEO, ads, content and social channels, matched to your goals and budget.",
        image: { src: "/assets/images/shared/process/strategy-architecture.webp", alt: "Team mapping out a strategy" },
      },
      {
        title: "Execution and Optimisation",
        description: "We launch your campaigns and keep improving them with live data, to lift reach, clicks and conversions.",
        image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people working on campaign content across several monitors" },
      },
      {
        title: "Reporting and Continuous Improvement",
        description:
          "Monthly reports show impressions, traffic, conversions, and ROI, so you always know what is working and what we'll do next.",
        image: { src: "/assets/images/shared/process/testing-quality-assurance.webp", alt: "Reviewing performance results across several monitors" },
      },
    ],
  },

  stack: {
    eyebrow: "Technologies We Use",
    title: "Our Digital Marketing Technology Stack",
    description: "We use an integrated set of tools to run joined-up campaigns, track results, and report with confidence.",
    groups: [
      { title: "Analytics and Reporting", icon: "chart", tools: ["Google Analytics 4", "Google Search Console", "Data Studio"] },
      { title: "SEO", icon: "layers", tools: ["SEMrush", "Ahrefs", "Ubersuggest"] },
      { title: "Advertising", icon: "bullhorn", tools: ["Google Ads", "Meta Ads Manager", "LinkedIn Ads"] },
      { title: "Email, CRM and Automation", icon: "envelope", tools: ["HubSpot", "Mailchimp", "Zoho Campaigns"] },
      { title: "Social and Content", icon: "share", tools: ["Canva", "Hootsuite", "Buffer"] },
    ],
  },

  faqDescription: "Clear answers about working with a local Hobart marketing team.",

  faqs: [
    {
      q: "What does your digital marketing service include?",
      a: "SEO, Google Ads and paid social, social media management, content marketing, email automation and reporting. Each is tailored to your goals and budget, and you can start with one service and add more later.",
    },
    {
      q: "How long does it take to see results?",
      a: "Paid ads can deliver visibility within days of launch. SEO and organic growth usually take around 3 to 6 months to show their full effect. We combine both, so you get early wins while long-term growth builds.",
    },
    {
      q: "How much does digital marketing cost in Hobart?",
      a: "It depends on your goals, competition, and the channels you choose. We offer flexible packages for startups, small businesses, and established organisations, and we give you a clear proposal after an initial conversation.",
    },
    {
      q: "Should I choose SEO or Google Ads?",
      a: "It depends on your timeline and budget. Google Ads brings customers sooner, while SEO builds lasting visibility at a lower cost per lead over time. Most businesses benefit from both, and we recommend the right mix.",
    },
    {
      q: "Which industries do you work with?",
      a: "We work with local businesses and professional organisations across Tasmania and Australia, including services, retail, health, education and property.",
    },
    {
      q: "Will I get reports?",
      a: "Yes. You receive a clear monthly report with real numbers on traffic, leads, conversions and return on spend, plus what we will do next.",
    },
    {
      q: "Where is IT Services Hobart based?",
      a: "We're at 111 Macquarie St, Hobart, Tasmania, and work with clients across Tasmania and the rest of Australia, in person or remotely.",
    },
    {
      q: "Is the first consultation free?",
      a: "Yes. The first conversation is free and carries no obligation to continue.",
    },
  ],

  cta: {
    title: "Ready to Grow Your Business Online?",
    description:
      "Tell us about your business and goals, and our Hobart team will give you a clear, honest plan to bring in more customers.",
  },

  enquiry: {
    title: "Let’s Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  },
};
