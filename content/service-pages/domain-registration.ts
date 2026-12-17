import type { SubServicePageContent } from "./types";

export const domainRegistration: SubServicePageContent = {
  name: "Domain Registration & Management",

  meta: {
    title: "Domain Registration and Management Hobart | IT Services Hobart",
    description:
      "We register, set up and manage your domain names, so your website and email always work, and your business name stays yours.",
  },

  hero: {
    title: "Domain Registration and Management: Your Business Name, Safely Looked After",
    tagline:
      "We register, set up and manage your domain names, so your website and email always work, and your business name stays yours.",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  },

  trust: ["Hobart-based team", "Operating in Tasmania since 2018", "Domains registered in your name", "Renewal tracking", "Local support"],

  why: {
    title: "Why Your Domain Name Matters",
    description:
      "Your domain is your address on the internet. It carries your brand, powers your website and email, and is expensive to lose.",
    items: [
      {
        title: "Your Online Identity",
        icon: "globe",
        tags: ["Brand name", "Easy to remember"],
        description: "A clear, memorable domain makes you easy to find, remember and recommend.",
      },
      {
        title: "Trust and Credibility",
        icon: "star",
        tags: [".com.au", "Local trust"],
        description: "The .com.au address tells customers you are an Australian business they can trust.",
      },
      {
        title: "The Start of Your Email",
        icon: "mail",
        tags: ["Business email", "Professional image"],
        description:
          "Professional email addresses depend on your domain, so name@yourbusiness.com.au looks established.",
      },
      {
        title: "Brand Protection",
        icon: "shieldCheck",
        tags: ["Name variations", "Brand safety"],
        description: "Registering key variations helps stop others from taking names similar to yours.",
      },
      {
        title: "Never Lose It",
        icon: "refresh",
        tags: ["Renewal reminders", "Auto-renew options"],
        description: "Expired domains can take websites and email offline. We track renewals so that never happens to you.",
      },
      {
        title: "Full Control",
        icon: "sliders",
        tags: ["DNS management", "Redirects"],
        description:
          "Manage DNS, redirects and subdomains with help from people who know how they connect to your website and email.",
      },
    ],
  },

  planning: {
    title: "Planning Before You Register: How We Protect Your Domain",
    description:
      "A little planning avoids expensive problems later. We get the name, ownership, and settings right from the start.",
    scenarios: [
      {
        title: "Choose a Strong Name",
        label: "How we start",
        heading: "Start With a Name That Lasts",
        subheading: "Short, clear and easy to say",
        description:
          "We help you pick a domain that is easy to spell, easy to say and fits your brand, and check that it won't be confused with a competitor or limit your growth.",
      },
      {
        title: "Check Availability and Eligibility",
        label: "Know the rules",
        heading: "Make Sure You Can Register It",
        subheading: "Australian domains have eligibility rules",
        description:
          "Domains such as .com.au have eligibility requirements, including an Australian presence and a link between the name and your business. We check what you need before you pay, so there are no surprises.",
      },
      {
        title: "Register in Your Name",
        label: "You own it",
        heading: "Your Business, Not Ours",
        subheading: "Ownership done properly",
        description:
          "We register your domain in your business name with your contact details, so you own it and can always prove it. No one else can hold your name hostage.",
      },
      {
        title: "Secure and Connect",
        label: "Protect it",
        heading: "Lock It Down and Link It Up",
        subheading: "Security and settings from day one",
        description:
          "We enable domain security features, set up DNS and connect your domain to your website, hosting and email, so everything works together.",
      },
      {
        title: "Plan Renewals",
        label: "No surprises",
        heading: "Keep Track of Every Renewal",
        subheading: "Never lose a domain by accident",
        description:
          "We record your renewal dates and costs, send reminders and agree in writing how renewals will be handled, so your domain doesn't lapse unnoticed.",
      },
    ],
    included: {
      title: "What Our Domain Review Covers",
      items: [
        "Ownership and registrant details: who legally owns each domain and whether the details are correct",
        "Renewal dates: when each domain expires and how it is renewed",
        "DNS records: how your domain points to your website and email",
        "Connected services: the website, hosting and email that rely on the domain",
        "Security settings: domain lock, account access and other protections",
        "Name variations: other versions of your name worth securing",
      ],
    },
  },

  stack: {
    title: "Our Domain Services and Tools",
    description:
      "We cover the full life of your domain, from registration to renewal, and connect it to everything that depends on it.",
    groups: [
      { title: "Domain Types", icon: "layers", tools: [".com", ".com.au", ".au", ".net.au", ".org.au"] },
      {
        title: "DNS Management",
        icon: "share",
        tools: ["DNS record changes", "redirects", "subdomains", "domain forwarding"],
      },
      { title: "Security", icon: "microchip", tools: ["domain lock", "account access controls", "SSL certificates"] },
      {
        title: "Connected Services",
        icon: "plug",
        tools: ["website hosting", "business email", "website setup", "domain transfers"],
      },
    ],
  },

  process: {
    title: "Our Domain Process",
    steps: [
      {
        title: "Discovery and Search",
        description:
          "We learn about your brand, then search and shortlist available names, including your preferred extensions.",
        image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" },
      },
      {
        title: "Registration",
        description: "We check eligibility and register your chosen domain in your business name.",
        image: { src: "/assets/images/shared/process/strategy-architecture.webp", alt: "Team mapping out a plan" },
      },
      {
        title: "DNS and Connection",
        description: "We link your domain to your website, hosting, and email, so everything works from day one.",
        image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people configuring systems across several monitors" },
      },
      {
        title: "Protection and Testing",
        description: "We turn on security settings and test that your website and email respond correctly.",
        image: { src: "/assets/images/shared/process/testing-quality-assurance.webp", alt: "Reviewing test results across several monitors" },
      },
      {
        title: "Renewal and Support",
        description:
          "We track your renewal dates, handle changes, and stay on hand for questions, transfers, and problems.",
        image: { src: "/assets/images/shared/process/launch-support-maintenance.webp", alt: "Team supporting a business after setup" },
      },
    ],
  },

  industries: {
    title: "Domain Help for Tasmanian Businesses",
    items: [
      {
        title: "New Businesses and Startups",
        description: "Find and secure the right name from the start, with email and website ready to connect.",
      },
      {
        title: "Taking Back Control",
        description:
          "We help businesses whose domain is registered under a former developer, relative or old provider, and work to move it into their own name.",
      },
      {
        title: "Rebrands and Name Changes",
        description: "Register your new name, set up redirects from the old one, and keep your search visibility.",
      },
      {
        title: "Multi-Brand and Multi-Site Businesses",
        description: "One tidy overview of every domain, renewal date, and connected service.",
      },
      {
        title: "Online Stores",
        description: "Protect your store's name and keep checkout and order emails working reliably.",
      },
      {
        title: "Community and Not-for-Profits",
        description:
          "Straightforward domain management for clubs, schools and charities, even as committee members change.",
      },
    ],
  },

  whyUs: {
    title: "Why Hobart Businesses Choose Us",
    description: "Real people, honest advice and a team that is a short drive away.",
    image: { src: "/assets/images/shared/stats/hobart-waterfront.webp", alt: "Hobart waterfront" },
    mobileImage: { src: "/assets/images/shared/stats/hobart-waterfront-mobile.webp", alt: "Hobart waterfront and kunanyi / Mount Wellington" },
    reasons: [
      {
        title: "Local and Accountable",
        description:
          "We are based in Hobart, so you can call us or meet us in person. When you have a domain question, you speak to someone who knows your setup.",
      },
      {
        title: "Honest Advice",
        description:
          "We tell you which domains you actually need, and which ones you don't, so you don't pay to register names you will never use.",
      },
      {
        title: "One Team, Whole Solution",
        description:
          "Domains, hosting, email, websites and ongoing technical support all in one place, so no one must chase another provider when something needs fixing.",
      },
    ],
  },

  faqDescription: "Clear answers about working with a local Hobart technology team.",

  faqs: [
    {
      q: "What is domain registration?",
      a: "Domain registration is the process of reserving your website address, such as yourbusiness.com.au, so that only you can use it. Registration is for a set period and must be renewed to keep it.",
    },
    {
      q: "What is the difference between .com.au and .com?",
      a: "The .com.au domain is for Australian businesses and signals a local presence, and it has eligibility rules. A .com domain is global and generally has no location requirement. Many businesses register both.",
    },
    {
      q: "Who can register a .com.au domain?",
      a: "You need an Australian presence, for example an ABN or ACN, and a connection between the domain name and your business. We check your eligibility before you register.",
    },
    {
      q: "Who owns my domain name?",
      a: "You should. We register domains in your business name, with your details, so you always have control and proof of ownership.",
    },
    {
      q: "Can you transfer my existing domain to you?",
      a: "Yes. We can transfer domains from other providers and take care of the steps, DNS settings and timing, so your website and email keep working.",
    },
    {
      q: "What happens if my domain expires?",
      a: "Your website and email can stop working, and someone else may eventually register the name. We track renewals and send reminders, so it doesn't happen.",
    },
    {
      q: "How much does a domain name cost?",
      a: "The cost depends on the extension and registration period. We give you a clear price before you register, plus any renewal costs, so there are no surprises.",
    },
    {
      q: "Can you help with DNS, email and website connections?",
      a: "Yes. We set up and manage the DNS records that link your domain to your website, hosting and business email, and fix problems when they happen.",
    },
  ],

  cta: {
    title: "Ready to Secure Your Business Name Online?",
    description: "Get a free review of your domains or help find and register the right name for your business.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let’s Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  },
};
