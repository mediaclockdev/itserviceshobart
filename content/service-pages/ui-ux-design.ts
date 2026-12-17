import type { Faq } from "../types";
import type { ServicePageContent } from "./types";

type Page = ServicePageContent;

export const uiUxDesign = {
  meta: {
    title: "UI/UX Design Hobart | IT Services Hobart",
    description:
      "Research-led UI/UX design for websites, web apps and mobile apps in Hobart and Tasmania, tested with prototypes before development begins.",
  },

  hero: {
    title: "UI/UX Design: Interfaces People Love to Use",
    tagline: "Research-led design that makes your app or website easy to use and hard to forget",
    description:
      "We design user-friendly websites, web applications and mobile apps for Hobart and Tasmanian businesses. Every screen is shaped by real user needs and your business goals and tested with prototypes before development begins. Delivered by a local team, you can meet in person.",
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
    "Figma prototypes before code",
    "Local, in-person support",
  ],

  whyInvest: {
    title: "Why Invest in Great UI/UX Design?",
    description: "A good design is not decoration. It decides whether people understand your product, trust it, and come back.",
    items: [
      {
        title: "Happier Users",
        icon: "smile",
        tags: ["Easy to use", "Less frustration"],
        description: "Clear layouts and intuitive navigation help people do what they came to do, without confusion or frustration.",
      },
      {
        title: "Higher Conversions",
        icon: "trendingUp",
        tags: ["Clear calls to action", "Smoother journeys"],
        description: "Well-designed journeys, forms and calls to action turn more visitors into enquiries, sign-ups and sales.",
      },
      {
        title: "Lower Development Costs",
        icon: "dollar",
        tags: ["Prototype first", "Less rework"],
        description: "Fixing a design on screen costs far less than fixing it in code, so testing early avoids expensive rework.",
      },
      {
        title: "A Stronger Brand",
        icon: "palette",
        tags: ["Consistent look", "Brand trust"],
        description: "Consistent colours, type and visuals make your business look professional and build trust at first glance.",
      },
      {
        title: "Accessible to Everyone",
        icon: "accessibility",
        tags: ["Accessibility", "Wider audience"],
        description:
          "Readable text, good contrast and clear controls make your product usable by more people, including those with disabilities.",
      },
      {
        title: "Ready for Development",
        icon: "code",
        tags: ["Design system", "Smooth handover"],
        description: "Organised files, design systems and clear handover notes let developers build exactly what was approved.",
      },
    ],
  } satisfies Page["services"],

  planning: {
    title: "Research Before Design:",
    description: "How We Protect Your Budget",
    scenarios: [
      {
        title: "Clarify Your Goals",
        label: "How we start",
        heading: "Start With Why, Not Screens",
        description:
          "We begin with what your product must achieve, who will use it and how success is measured. Every design decision then has a reason behind it, not just a personal preference.",
      },
      {
        title: "Understand Your Users",
        label: "Know your audience",
        heading: "Design for Real People",
        description:
          "We study who your users are, what they need, and where they get stuck today. That shows us where good design will make the biggest difference.",
      },
      {
        title: "Map the Journey",
        label: "Plan the flow",
        heading: "Organise Before You Design",
        description:
          "We map user journeys, page structure and key tasks before drawing a single screen. A clear flow makes the final design simpler, and the product is easier to use.",
      },
      {
        title: "Prototype and Test",
        label: "Test early",
        heading: "Click Through It Before It's Built",
        description:
          "You and your users try interactive prototypes before development starts. Changes are quick and inexpensive at this stage, and much harder once the product is built.",
      },
      {
        title: "Agree a Written Estimate",
        label: "No surprises",
        heading: "A Clear Scope, Timeline and Price",
        description:
          "Before design begins, you receive the scope, timeline, and cost in writing. You know exactly what you are getting and what it costs, so there are no surprises about mid-projects.",
      },
    ],
    included: {
      title: "What Our Discovery Covers",
      items: [
        "Business goals and success measures",
        "Target users and their needs",
        "Existing product or website review",
        "Competitor and market review",
        "Brand and accessibility requirements",
        "Scope, timeline and written estimate",
      ],
    },
  } satisfies Page["expectations"],

  projects: {
    title: "Designs We Have Delivered",
  } satisfies Page["projects"],

  process: {
    title: "Our 6-Step Process",
    steps: [
      {
        title: "Discovery and Research",
        description: "We learn about your business, users and competitors, then agree on clear goals for the design.",
        image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" },
      },
      {
        title: "Information Architecture",
        description: "We map user journeys, page structure, and navigation, so people can find what they need quickly.",
        image: { src: "/assets/images/shared/process/strategy-architecture.webp", alt: "Team mapping out user journeys" },
      },
      {
        title: "Wireframing",
        description:
          "We sketch the layout and flow of every key screen in simple form, so you can agree on the structure before visual design begins.",
        image: { src: "/assets/images/shared/blog/app-development-customer-engagement.webp", alt: "Designer arranging wireframes on a glass wall" },
      },
      {
        title: "Visual UI Design",
        description: "We apply your brand to create polished screens, with consistent colours, typography, and components.",
        image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people working on designs across several monitors" },
      },
      {
        title: "Prototyping and Testing",
        description: "We build interactive prototypes that you and real users can try, then refine the design based on feedback.",
        image: { src: "/assets/images/shared/process/testing-quality-assurance.webp", alt: "Reviewing a prototype across several monitors" },
      },
      {
        title: "Handover and Support",
        description: "We deliver organised design files and a design system and support your developers as the product is built.",
        image: { src: "/assets/images/shared/process/launch-support-maintenance.webp", alt: "Team supporting developers through the build" },
      },
    ],
  } satisfies Page["process"],

  stack: {
    title: "Our UI/UX Design Toolkit",
    description: "We use industry-standard tools to design, prototype and hand over work smoothly. These are the ones we use most.",
    groups: [
      { title: "Design and Prototyping", icon: "layers", tools: ["Figma", "Adobe XD"] },
      { title: "Graphics and Branding", icon: "layers", tools: ["Adobe Photoshop", "Illustrator"] },
      { title: "Research and Testing", icon: "microchip", tools: ["User interviews", "Usability testing", "Heatmaps"] },
      { title: "Planning and Flow", icon: "plug", tools: ["User journey maps", "Sitemaps", "Wireframes"] },
      { title: "Design Systems", icon: "database", tools: ["Reusable components", "Style guides", "Brand libraries"] },
      { title: "Accessibility", icon: "microchip", tools: ["WCAG guidelines", "Colour contrast checks"] },
      { title: "Mobile Design", icon: "server", tools: ["iOS Human Interface Guidelines", "Material Design"] },
      { title: "Handover", icon: "aws", tools: ["Developer specs", "Asset exports", "Design documentation"] },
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
          "We are based in Hobart, so you can sit down with the designers shaping your product. We also work with clients across Tasmania and Australia, in person or online.",
      },
      {
        title: "Honest Advice",
        description:
          "We recommend what suits your goals and budget. If a small design refresh will do the job, we'll tell you before you invest in a full redesign.",
      },
      {
        title: "One Team, Whole Solution",
        description:
          "Design and development under one roof, so what we design is what gets built, with plain-English communication throughout.",
      },
    ],
  } satisfies Page["overview"],

  tasmanianBusinesses: {
    title: "UI/UX Design for Tasmanian Businesses",
    items: [
      { title: "Website Design", description: "Clean, conversion-focused designs for business websites and online stores." },
      { title: "Mobile App Design", description: "Intuitive iPhone and Android interfaces that follow platform guidelines and feel natural to use." },
      { title: "Web Application Design", description: "Clear dashboards, portals, and workflows that make complex tasks simple." },
      {
        title: "Redesign and UX Audit",
        description: "Review an existing website or app, find what frustrates users and fix it with focused improvements.",
      },
      { title: "Design Systems", description: "Reusable components and style guides that keep your product consistent as it grows." },
      {
        title: "Startup MVP Design",
        description: "A lean, testable design for your first version, so you can validate your idea before you invest further.",
      },
    ],
  } satisfies Page["capabilities"],

  reviewsTitle: "What Our Clients Say",

  faqTitle: "Frequently Asked Questions",

  faqs: [
    {
      q: "What is the difference between UI and UX design?",
      a: "UX (user experience) design is about how a product works and feels: the structure, flow and ease of use. UI (user interface) design is about how it looks: the layout, colours, typography and visual details. Good products need both.",
    },
    {
      q: "How much does UI/UX design cost in Hobart?",
      a: "Cost depends on the number of screens, research needed, prototype detail, and complexity. A single website costs less than a multi-platform app. We provide a written estimate after discovery.",
    },
    {
      q: "How long does the design process take?",
      a: "A focused website design often takes a few weeks, while larger apps and platforms take longer. We give you a realistic timeline once the scope is agreed.",
    },
    {
      q: "Can you redesign my existing website or app?",
      a: "Yes. We review your current product, find the usability problems, and either refresh the design or rebuild it, depending on what gives you the best return.",
    },
    {
      q: "Will you hand over the designs to my developers?",
      a: "Yes. We deliver organised design files, a style guide and developer specs, and our own team can build the finished design if you prefer.",
    },
  ] satisfies Faq[],

  cta: {
    title: "Ready to Design Something Great?",
    description: "Share your idea and we'll give you practical, honest advice on the best way to design it for your users.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let's Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  } satisfies Page["enquiry"],
};
