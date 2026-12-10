// Written from the Digital Marketing page's social media copy. TODO: check with the client.

import type { SubServicePageContent } from "./types";

export const socialMediaMarketing: SubServicePageContent = {
  name: "Social Media Marketing",

  meta: {
    title: "Social Media Marketing Hobart | IT Services Hobart",
    description:
      "Social media marketing in Hobart. Content, community management and paid social on Facebook, Instagram and LinkedIn for Tasmanian businesses.",
  },

  hero: {
    title: "Social Media Marketing: Content That Builds Your Audience",
    tagline:
      "We plan, create and manage social media for Tasmanian businesses, building awareness and engagement on Facebook, Instagram and LinkedIn.",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  },

  trust: ["Hobart-based team", "Operating in Tasmania since 2018", "Facebook & Instagram", "LinkedIn", "Monthly reporting"],

  why: {
    title: "Why Invest in Social Media?",
    description:
      "Your customers spend time on social every day. Consistent, useful content keeps your business front of mind when they’re ready to buy.",
    items: [
      {
        title: "Brand Awareness",
        icon: "rocket",
        tags: ["Reach", "Recognition"],
        description: "Get your business seen by more local people, more often.",
      },
      {
        title: "Engaged Community",
        icon: "refresh",
        tags: ["Comments", "Messages", "Reviews"],
        description: "Build relationships with customers who comment, share and recommend you.",
      },
      {
        title: "Consistent Content",
        icon: "upload",
        tags: ["Content calendar", "Posts", "Video"],
        description: "A planned calendar of posts, so your pages never go quiet.",
      },
      {
        title: "Paid Social Campaigns",
        icon: "bolt",
        tags: ["Meta Ads", "LinkedIn Ads"],
        description: "Boost your best content and target precise local audiences with paid campaigns.",
      },
      {
        title: "Traffic and Enquiries",
        icon: "plug",
        tags: ["Website visits", "Leads"],
        description: "Turn followers into website visitors, enquiries and customers.",
      },
      {
        title: "Insight Into Your Audience",
        icon: "search",
        tags: ["Analytics", "Reporting"],
        description: "Learn what your customers respond to and use it across all your marketing.",
      },
    ],
  },

  planning: {
    title: "Strategy Before Posting:",
    description: "How We Plan Your Social Media",
    scenarios: [
      {
        title: "Know Your Audience",
        label: "How we start",
        heading: "Start With Who You Want to Reach",
        description: "We define your ideal customers and which platforms they actually use.",
      },
      {
        title: "Find Your Voice",
        label: "Be recognisable",
        heading: "A Consistent Brand Personality",
        description: "We agree a tone, visual style and content themes that feel like your business.",
      },
      {
        title: "Plan Your Content",
        label: "Stay consistent",
        heading: "A Calendar You Can Approve",
        description: "You see and approve a monthly content calendar before anything is posted.",
      },
      {
        title: "Engage, Don’t Just Post",
        label: "Build community",
        heading: "Conversations, Not Broadcasts",
        description: "We respond to comments and messages and join relevant local conversations.",
      },
      {
        title: "Measure and Improve",
        label: "No surprises",
        heading: "Clear Reports Every Month",
        description: "Monthly reports show reach, engagement, followers and enquiries, with what we’ll change next.",
      },
    ],
    included: {
      title: "What Our Social Strategy Covers",
      items: [
        "Audience and platform research",
        "Competitor review",
        "Brand voice and visual style",
        "Content themes and calendar",
        "Paid social recommendations",
        "Measures and reporting schedule",
      ],
    },
  },

  stack: {
    title: "Our Social Media Toolkit",
    description: "The tools we use to create, schedule and measure your social content.",
    groups: [
      { title: "Platforms", icon: "share", tools: ["Facebook", "Instagram", "LinkedIn"] },
      { title: "Content", icon: "layers", tools: ["Canva", "Adobe Express", "Short-form video"] },
      { title: "Scheduling", icon: "envelope", tools: ["Meta Business Suite", "Hootsuite", "Buffer"] },
      { title: "Ads & Analytics", icon: "chart", tools: ["Meta Ads Manager", "LinkedIn Ads", "Power BI"] },
    ],
  },

  process: {
    title: "Our Social Media Process",
    steps: [
      {
        title: "Discovery & Audit",
        description: "We review your current pages, audience and competitors to find quick wins and opportunities.",
        image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" },
      },
      {
        title: "Strategy & Calendar",
        description: "We set goals, content themes and a monthly calendar for your approval.",
        image: { src: "/assets/images/shared/process/strategy-architecture.jpg", alt: "Team mapping out a strategy" },
      },
      {
        title: "Content Creation",
        description: "We design graphics, write captions and produce short videos in your brand style.",
        image: { src: "/assets/images/shared/blog/app-development-customer-engagement.png", alt: "Designer arranging content layouts on a glass wall" },
      },
      {
        title: "Publishing & Engagement",
        description: "We schedule posts, run paid campaigns and respond to comments and messages.",
        image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people working on content across several monitors" },
      },
      {
        title: "Reporting & Improvement",
        description: "Monthly reports show what worked and guide next month’s content.",
        image: { src: "/assets/images/shared/process/testing-quality-assurance.jpg", alt: "Reviewing performance results across several monitors" },
      },
    ],
  },

  industries: {
    title: "Social Media for Tasmanian Businesses",
    items: [
      { title: "Tourism and Hospitality", description: "Showcase experiences, menus and events to visitors and locals." },
      { title: "Retail", description: "Launch products, share offers and drive foot traffic and online sales." },
      { title: "Trades and Services", description: "Show your work, build trust and win referrals." },
      { title: "Health and Wellbeing", description: "Share helpful advice and bring in new clients." },
      { title: "Professional Services", description: "Build authority and connections on LinkedIn." },
      { title: "Community and Education", description: "Keep members, parents and supporters informed and involved." },
    ],
  },

  whyUs: {
    title: "Why Hobart Businesses Choose Us",
    description: "Real people, local knowledge and content that sounds like you.",
    image: { src: "/assets/images/shared/stats/hobart-waterfront.webp", alt: "Hobart waterfront" },
    reasons: [
      {
        title: "Local and Accountable",
        description: "We’re based in Hobart and understand what Tasmanian audiences respond to.",
      },
      {
        title: "Honest Advice",
        description: "We focus on the platforms that suit your business, not on being everywhere at once.",
      },
      {
        title: "One Team, Whole Solution",
        description: "Social, SEO, ads and your website all in one place, working towards the same goals.",
      },
    ],
  },

  faqs: [
    {
      q: "Which social media platforms should my business be on?",
      a: "It depends on your customers. Facebook and Instagram suit most local businesses, while LinkedIn suits professional and B2B services. We’ll recommend the right mix.",
    },
    {
      q: "How often will you post?",
      a: "We agree a posting schedule that fits your goals and budget, typically several posts a week, planned in a monthly calendar.",
    },
    {
      q: "Do I get to approve content before it’s posted?",
      a: "Yes. You review and approve the content calendar before anything goes live.",
    },
    {
      q: "Do you manage paid social ads too?",
      a: "Yes. We run Meta and LinkedIn ad campaigns alongside your organic content.",
    },
    {
      q: "How do you measure results?",
      a: "Monthly reports cover reach, engagement, follower growth, website visits and enquiries from social.",
    },
  ],

  cta: {
    title: "Ready to Grow Your Audience?",
    description: "Get a free review of your social pages and practical ideas to start engaging more customers.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let’s Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  },
};
