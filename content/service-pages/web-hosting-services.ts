import type { SubServicePageContent } from "./types";

export const webHostingServices: SubServicePageContent = {
  name: "Web Hosting Services",

  meta: {
    title: "Web Hosting Services Hobart | IT Services Hobart",
    description:
      "We host, protect and look after your website, so it loads quickly, stays online and is backed by a Hobart team you can call.",
  },

  hero: {
    title: "Web Hosting Services in Hobart: Fast, Secure and Locally Supported",
    tagline:
      "We host, protect and look after your website, so it loads quickly, stays online and is backed by a Hobart team you can call.",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  },

  trust: ["Hobart-based team", "Operating in Tasmania since 2018", "Secure hosting", "Regular backups", "Local support"],

  why: {
    title: "Why Choose Managed Web Hosting?",
    description:
      "Your website is only useful when it is online, fast, and safe. Good hosting protects your reputation, your search rankings, and your sales.",
    items: [
      {
        title: "Fast Loading Speeds",
        icon: "gauge",
        tags: ["Page speed", "Caching"],
        description: "Quick pages keep visitors on your site and help your Google rankings.",
      },
      {
        title: "Reliable and Online",
        icon: "globe",
        tags: ["Monitoring", "Stability"],
        description: "Monitored hosting helps keep your website available, and problems are spotted early.",
      },
      {
        title: "Security Built In",
        icon: "shieldCheck",
        tags: ["SSL", "Malware protection"],
        description: "SSL certificates, firewalls, and malware protection keep your site and your customers safe.",
      },
      {
        title: "Regular Backups",
        icon: "cloudDownload",
        tags: ["Automatic backups", "Quick restore"],
        description: "Your website is backed up, so it can be restored quickly if something goes wrong.",
      },
      {
        title: "Room to Grow",
        icon: "trendingUp",
        tags: ["Scalable plans", "No re-platforming"],
        description: "Move up to more power as your traffic grows, without changing providers or rebuilding.",
      },
      {
        title: "Support from Real People",
        icon: "users",
        tags: ["Local support", "Fast response"],
        description:
          "A local team looks after updates and problems, so you don't have to deal with an overseas help desk.",
      },
    ],
  },

  planning: {
    title: "Planning Before Moving: How We Protect Your Website",
    description:
      "Moving or setting up hosting goes smoothly when it is planned. We work out the details first, so your site stays online and nothing gets lost.",
    scenarios: [
      {
        title: "Review Your Website Needs",
        label: "How we start",
        heading: "Start With How Your Site Is Used",
        subheading: "Understand before we change anything",
        description:
          "We look at your website platform, traffic, features, and current hosting. That shows how much power you really need and whether your present setup is holding you back.",
      },
      {
        title: "Choose the Right Hosting",
        label: "Pick the right fit",
        heading: "Match the Hosting to Your Website",
        subheading: "No paying for what you don't need",
        description:
          "We recommend a plan based on your site type, traffic and budget, and explain the options in plain language, so you get the performance you need without overspending.",
      },
      {
        title: "Plan the Move",
        label: "Avoid downtime",
        heading: "Move Without Taking Your Site Offline",
        subheading: "A timetable that suits your business",
        description:
          "We copy your website to the new hosting, test it before the switch and choose a quiet time to go live, so customers don't notice the change.",
      },
      {
        title: "Secure and Back Up",
        label: "Protect your site",
        heading: "Security and Backups from Day One",
        subheading: "Set up before problems happen",
        description:
          "We install SSL, configure security settings and schedule backups, so your site is protected and can be restored quickly if needed.",
      },
      {
        title: "Agree a Clear Plan",
        label: "No surprises",
        heading: "Know the Scope, Timeline and Cost",
        subheading: "In writing, before we start",
        description:
          "You receive a written plan covering what will be done, when, any downtime and what it costs, so everyone knows what to expect.",
      },
    ],
    included: {
      title: "What Our Hosting Review Covers",
      items: [
        "Website platform: WordPress, WooCommerce, custom or other, and what it needs to run well",
        "Traffic and performance: how many visitors you get and how fast your pages load",
        "Current hosting: provider, plan, cost and any limits you are hitting",
        "Domain and DNS: who controls your domain and how it is set up",
        "Security and backups: SSL, updates, protection and how you would recover from a problem",
        "Email and extras: business email and other services tied to your hosting",
      ],
    },
  },

  stack: {
    title: "Our Hosting Platforms and Tools",
    description: "We choose dependable hosting technology and set it up properly, so your website runs quickly and safely.",
    groups: [
      { title: "Hosting Types", icon: "server", tools: ["Shared hosting", "WordPress hosting", "VPS", "Cloud hosting"] },
      {
        title: "Performance",
        icon: "chart",
        tools: ["Caching", "CDN", "Image optimisation", "Uptime monitoring"],
      },
      {
        title: "Security",
        icon: "microchip",
        tools: ["SSL certificates", "Firewall", "Malware scanning", "Security updates"],
      },
      {
        title: "Domains and Email",
        icon: "envelope",
        tools: ["Domain registration", "DNS management", "Business email", "Website backups"],
      },
    ],
  },

  process: {
    title: "Our Web Hosting Process",
    steps: [
      {
        title: "Discovery and Audit",
        description: "We review your website, traffic, domain, and current hosting, then agree on what needs to happen.",
        image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" },
      },
      {
        title: "Hosting Plan",
        description: "We recommend the right plan and give you a written scope, timeline, and price.",
        image: { src: "/assets/images/shared/process/strategy-architecture.webp", alt: "Team mapping out a plan" },
      },
      {
        title: "Setup and Migration",
        description: "We set up your hosting, copy your site across and configure security, SSL and backups.",
        image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people configuring systems across several monitors" },
      },
      {
        title: "Testing and Go-Live",
        description:
          "We test pages, forms and email before switching over, then go live at a quiet time to avoid disruption.",
        image: { src: "/assets/images/shared/process/testing-quality-assurance.webp", alt: "Reviewing test results across several monitors" },
      },
      {
        title: "Monitoring and Support",
        description: "We monitor your site, keep it updated, and stay on hand for questions, changes and fixes.",
        image: { src: "/assets/images/shared/process/launch-support-maintenance.webp", alt: "Team supporting a business after launch" },
      },
    ],
  },

  industries: {
    title: "Hosting for Tasmanian Businesses",
    items: [
      {
        title: "Business Websites",
        description: "Reliable hosting for brochures and service websites that need to be fast, secure, and always online.",
      },
      {
        title: "Online Stores",
        description:
          "Secure, quick hosting for WooCommerce and other online shops, where speed and uptime directly affect sales.",
      },
      {
        title: "WordPress and CMS Sites",
        description: "Hosting set up for WordPress, with updates, caching and backups looked after.",
      },
      {
        title: "Web Applications and Portals",
        description: "Scalable hosting for custom web apps, client portals, and booking systems.",
      },
      {
        title: "Tourism and Hospitality",
        description: "Stable hosting that copes with busy booking seasons and sudden traffic spikes.",
      },
      {
        title: "Community and Education",
        description: "Affordable, dependable hosting for clubs, schools, charities and community groups.",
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
          "We are based in Hobart, so you can call us or meet us in person. When your website has a problem, you speak to someone who knows your setup, not a faceless help desk.",
      },
      {
        title: "Honest Advice",
        description:
          "We recommend what suits your website and budget, not the biggest plan. If a simple hosting plan is enough, we'll keep it simple.",
      },
      {
        title: "One Team, Whole Solution",
        description:
          "Hosting, website, domain, email, SEO and ongoing technical support all in one place, so no one must chase another provider when something needs to be fixed.",
      },
    ],
  },

  faqDescription: "Clear answers about working with a local Hobart technology team.",

  faqs: [
    {
      q: "What is web hosting?",
      a: "Web hosting is the service that stores your website's files and makes them available on the internet. Good hosting keeps your site fast, secure, and online.",
    },
    {
      q: "What is the difference between shared, VPS and cloud hosting?",
      a: "Shared hosting places many sites on one server and suits small, simple websites. VPS and cloud hosting give you more dedicated resources and suit busier sites, stores and applications. We recommend the right level for your site.",
    },
    {
      q: "Can you move my existing website without downtime?",
      a: "Yes, in most cases. We copy your site to the new hosting, test it, then switch over at a quiet time, so visitors rarely notice the change. We always plan the move in advance and keep your old hosting live until the switch is confirmed.",
    },
    {
      q: "Will my website be backed up?",
      a: "Yes. We schedule regular backups so your site can be restored if something goes wrong.",
    },
    {
      q: "Do you host WordPress and online stores?",
      a: "Yes. We host WordPress websites, WooCommerce stores and custom-built sites, with settings tuned for speed and security.",
    },
    {
      q: "Where will my website be hosted?",
      a: "We'll tell you exactly where your site is hosted when we recommend a plan, so there are no surprises.",
    },
    {
      q: "How much does web hosting cost?",
      a: "Cost depends on the type of plan, the size and traffic of your website, and any extras such as backups, email and security. We give you a clear proposal after your free hosting review.",
    },
    {
      q: "What happens if my website goes down?",
      a: "We monitor your site and respond quickly to fix problems. You can also call our Hobart team directly for help.",
    },
  ],

  cta: {
    title: "Ready for Hosting You Can Rely On?",
    description: "Get a free review of your current hosting and a clear plan for a faster, safer website.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let’s Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  },
};
