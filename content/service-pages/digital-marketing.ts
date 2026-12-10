// Copy from the current live page: itserviceshobart.com.au/digital-marketing-hobart/
// Sections the live page doesn't have (services, expectations, capabilities) follow the Mobile App Development page.

import type { ServicePageContent } from "./types";

export const digitalMarketing: ServicePageContent = {
  id: "digital-marketing",

  meta: {
    title: "Digital Marketing Hobart | IT Services Hobart",
    description:
      "Looking for digital marketing in Hobart? SEO, Google Ads, social media and content campaigns that grow your visibility, enquiries and revenue.",
  },

  hero: {
    eyebrow: "Most Trusted Digital Marketing Service in Hobart",
    tagline: "Local & Affordable Digital Marketing",
    description:
      "We help Tasmanian businesses grow their online visibility, attract customers and increase revenue through proven, data-driven digital strategies.",
    trustNote: "Trusted by 100+ Businesses in Tasmania",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  },

  overview: {
    eyebrow: "Why Choose IT Services Hobart",
    title: "Why Businesses Choose IT Services Hobart",
    description:
      "Our clients trust us because we focus on measurable growth, not vanity metrics. We tailor each campaign to your brand, audience and goals, so every click and conversion brings you closer to success.",
    image: {
      src: "/assets/images/shared/stats/hobart-waterfront.webp",
      alt: "Hobart waterfront",
    },
    reasons: [
      {
        title: "A Strategy, Not Just a Presence",
        description:
          "Every business needs a plan for being found online. We build one around your market, your customers and your budget.",
      },
      {
        title: "Local Insight, Global Trends",
        description:
          "We understand the Hobart and Tasmanian market and blend creativity, data and technology to deliver campaigns that actually perform.",
      },
      {
        title: "Measurable Results",
        description:
          "We don’t guess. We execute based on data and report on the numbers that matter: traffic, leads, conversions and return on spend.",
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
      "Hobart businesses are increasingly turning to digital channels to reach their audiences. We cover the channels that bring in real enquiries.",
    // TODO: swap in dedicated images for each service.
    items: [
      {
        title: "Search Engine Optimisation (SEO)",
        image: {
          src: "/assets/images/services/digital-marketing/cover.jpg",
          alt: "Digital marketing dashboard on a desktop screen and smartphone",
        },
        paragraphs: [
          "Rank higher and attract organic, high-intent traffic with SEO strategies tailored to the Hobart market.",
          "We start with keyword and competitor research, then improve your site’s content, structure, speed and local listings, so customers searching for what you offer find you first.",
        ],
        points: ["Local SEO & Google Business Profile", "Keyword & Competitor Research", "On-page & Technical SEO"],
      },
      {
        title: "PPC & Google Ads",
        image: {
          src: "/assets/images/shared/stats/industry-experience.webp",
          alt: "Marketer reviewing campaign charts across two monitors",
        },
        paragraphs: [
          "Drive instant visibility with smart, cost-effective ad campaigns that put your brand in front of ready-to-buy customers.",
          "We set up and manage campaigns on Google Ads, Meta and LinkedIn, then refine targeting, bids and ad copy using real-time data so your budget goes where it performs.",
        ],
        points: ["Google Search & Display Ads", "Meta & LinkedIn Ads", "Conversion Tracking"],
      },
      {
        title: "Social Media Marketing",
        image: {
          src: "/assets/images/shared/blog/app-development-customer-engagement.png",
          alt: "Designer arranging content layouts on a glass wall",
        },
        paragraphs: [
          "Build awareness and engagement on Facebook, Instagram and LinkedIn with creative content strategies.",
          "From content calendars to posts, videos and paid boosts, we help you grow an audience that knows, trusts and chooses your business.",
        ],
        points: ["Content Planning & Creation", "Community Engagement", "Paid Social Campaigns"],
      },
    ],
  },

  services: {
    title: "What We Can Do for Your Marketing",
    description:
      "Each campaign is tailored to your company’s objectives. Pick the service that fits where your business is today.",
    items: [
      {
        title: "Search Engine Optimisation",
        icon: "search",
        tags: ["Local SEO", "Keywords", "Technical"],
        description:
          "Rank higher and attract organic, high-intent traffic with SEO strategies designed for the Hobart market.",
      },
      {
        title: "PPC & Google Ads",
        icon: "bolt",
        tags: ["Google Ads", "Meta Ads", "LinkedIn"],
        description:
          "Instant visibility with cost-effective ad campaigns that reach customers who are ready to buy.",
      },
      {
        title: "Social Media Marketing",
        icon: "rocket",
        tags: ["Facebook", "Instagram", "LinkedIn"],
        description:
          "Build awareness and engagement with creative content that grows your audience.",
      },
      {
        title: "Content Marketing",
        icon: "upload",
        tags: ["Blogs", "Video", "Creative"],
        description:
          "Educate and convert with blogs, videos and creative posts that establish your authority.",
      },
      {
        title: "Email Marketing & Automation",
        icon: "plug",
        tags: ["Campaigns", "Automation", "CRM"],
        description:
          "Nurture leads and improve retention with personalised campaigns that speak directly to your audience.",
      },
      {
        title: "Conversion Optimisation",
        icon: "refresh",
        tags: ["UX", "CTAs", "A/B Testing"],
        description:
          "Turn more visitors into paying customers with a better user experience and compelling calls to action.",
      },
    ],
  },

  expectations: {
    title: "What You Can Expect from Us",
    description:
      "Every business is different. Here’s what working with us looks like, depending on where you’re starting from.",
    scenarios: [
      {
        title: "If you’re just getting started online",
        description:
          "We start with discovery. We learn about your business, audience and competitors, then recommend the channels that will bring results soonest for your budget.",
      },
      {
        title: "If you’re not showing up on Google",
        description:
          "We audit your website, search rankings and Google Business Profile, then give you a clear, prioritised plan to improve your local visibility.",
      },
      {
        title: "If you’re spending on ads without results",
        description:
          "We review your campaigns, tracking and landing pages first. You get an honest assessment of where budget is being wasted and what to change.",
      },
      {
        title: "If your social media has stalled",
        description:
          "We build a content plan around your brand and audience, so you post consistently with content people actually engage with.",
      },
      {
        title: "If you want to grow an established business",
        description:
          "We combine short-term wins from paid ads with long-term growth from SEO and content, and scale what’s working.",
      },
    ],
    included: {
      title: "What every client gets",
      items: [
        "A named point of contact, in Hobart, who answers your calls",
        "Plain-English updates, with no jargon and no surprises",
        "A clear roadmap from day one",
        "No wasted budget on unproven tactics",
        "Constant optimisation for better results",
        "Detailed monthly performance reports",
      ],
    },
  },

  capabilities: {
    eyebrow: "What We Do",
    title: "Digital Marketing Capabilities",
    items: [
      {
        title: "SEO & Local Search",
        description: "Higher rankings on Google and in local map results for the searches that matter.",
      },
      {
        title: "Paid Advertising",
        description: "Google, Meta and LinkedIn campaigns managed for return on spend.",
      },
      {
        title: "Social Media",
        description: "Content and campaigns that grow awareness and engagement.",
      },
      {
        title: "Content Creation",
        description: "Blogs, videos and creative posts that build your authority.",
      },
      {
        title: "Email & Automation",
        description: "Personalised campaigns that nurture leads and keep customers coming back.",
      },
      {
        title: "Analytics & Reporting",
        description: "Clear reports on impressions, traffic, conversions and ROI.",
      },
    ],
  },

  process: {
    eyebrow: "Our Methodology",
    title: "Our Proven Marketing Procedure",
    description:
      "Our digital marketing service is structured around transparency, analytics and long-term ROI. We don’t guess; we execute based on data.",
    steps: [
      {
        title: "Discovery & Research",
        description:
          "We learn about your business, target audience and competitors. Using keyword research, analytics and insights, we identify opportunities for growth and visibility.",
        image: {
          src: "/assets/images/shared/process/discovery-planning.webp",
          alt: "Team planning a project around a whiteboard",
        },
      },
      {
        title: "Strategy & Campaign Planning",
        description:
          "We develop a data-driven strategy, including SEO, PPC, content and social channels, aligned with your goals and marketing budget.",
        image: {
          src: "/assets/images/shared/process/strategy-architecture.jpg",
          alt: "Team mapping out a strategy",
        },
      },
      {
        title: "Execution & Optimisation",
        description:
          "We launch multi-platform campaigns and continually refine them using real-time analytics to boost reach, clicks and conversions.",
        image: {
          src: "/assets/images/shared/process/design-development.webp",
          alt: "Two people working on campaign content across several monitors",
        },
      },
      {
        title: "Reporting & Continuous Improvement",
        description:
          "Detailed monthly reports show impressions, traffic, conversions and ROI, so you always know how your campaigns are performing.",
        image: {
          src: "/assets/images/shared/process/testing-quality-assurance.jpg",
          alt: "Reviewing performance results across several monitors",
        },
      },
    ],
  },

  stack: {
    eyebrow: "Technologies We Use",
    title: "Our Digital Marketing Technology Stack",
    description:
      "An integrated set of marketing tools lets us run high-performance, cross-channel campaigns that maximise your return on investment.",
    groups: [
      { title: "Analytics & SEO", icon: "chart", tools: ["Google Analytics 4", "Google Search Console", "SEMrush", "Ahrefs"] },
      { title: "Advertising", icon: "bullhorn", tools: ["Google Ads", "Meta Ads Manager", "LinkedIn Ads"] },
      { title: "Automation & CRM", icon: "envelope", tools: ["HubSpot", "Mailchimp", "Zoho Campaigns"] },
      { title: "Social & Content", icon: "share", tools: ["Canva", "Hootsuite", "Buffer", "Power BI"] },
    ],
  },

  faqs: [
    {
      q: "What does your digital marketing service include?",
      a: "SEO, PPC, social media, content marketing and email automation, each tailored to your business’s objectives.",
    },
    {
      q: "How long does it take to see results?",
      a: "Paid ads can deliver instant visibility, while SEO and organic strategies take 3–6 months to show full results. Our hybrid approach combines short-term wins with sustainable long-term growth.",
    },
    {
      q: "Is your service affordable for small businesses?",
      a: "Yes. We offer flexible packages designed for startups, small businesses and growing enterprises.",
    },
    {
      q: "What industries do you serve?",
      a: "We’ve helped businesses in retail, education, healthcare, real estate and professional services improve their online presence and customer reach.",
    },
    {
      q: "Do you offer reports and insights?",
      a: "Yes. We provide transparent, detailed reports with real data on engagement, leads and conversions, so you can track your success clearly.",
    },
    {
      q: "Where is IT Services Hobart based?",
      a: "We’re based in Hobart, Tasmania, and work with clients across Tasmania and the rest of Australia, in person or remotely.",
    },
    {
      q: "Is the first consultation free?",
      a: "Yes. The initial conversation is free, with no obligation to continue.",
    },
  ],

  enquiry: {
    title: "Let’s Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  },
};
