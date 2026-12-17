import type { SubServicePageContent } from "./types";

export const businessEmailSolutions: SubServicePageContent = {
  name: "Business Email Solutions",

  meta: {
    title: "Business Email Solutions Hobart | IT Services Hobart",
    description:
      "We set up, secure and support business email for Tasmanian businesses, so your team looks professional, stays protected and never misses a message.",
  },

  hero: {
    title: "Business Email Solutions: Professional, Secure and Reliable",
    tagline:
      "We set up, secure and support business email for Tasmanian businesses, so your team looks professional, stays protected and never misses a message.",
    form: {
      title: "Get A Free Quote",
      description: "How can we help your business today?",
      submitLabel: "Book my free slot",
    },
  },

  trust: ["Hobart-based team", "Operating in Tasmania since 2018", "Safe email migration", "Security built in", "Local support"],

  why: {
    title: "Why Invest in Professional Business Email?",
    description:
      "Email is still how most businesses win work, send invoices and talk to customers. A proper setup protects your reputation and your time.",
    items: [
      {
        title: "A Professional Image",
        icon: "star",
        tags: ["Your own domain", "Brand trust"],
        description:
          "Use addresses like name@yourbusiness.com.au instead of free email accounts, so customers see an established business.",
      },
      {
        title: "Reliable Delivery",
        icon: "mail",
        tags: ["Inbox delivery", "Authentication"],
        description: "Correctly configured email lands in inboxes, not spam folders, so quotes and invoices get read.",
      },
      {
        title: "Stronger Security",
        icon: "shieldCheck",
        tags: ["Spam filtering", "multi-factor sign-in"],
        description:
          "Spam and phishing filtering and multi-factor sign-in protect your team from the most common email attacks.",
      },
      {
        title: "Works on Every Device",
        icon: "devices",
        tags: ["Mobile sync", "Webmail"],
        description:
          "Email, calendars and contacts stay in sync across phones, laptops and webmail, in the office or on the road.",
      },
      {
        title: "Built for Teamwork",
        icon: "users",
        tags: ["Shared mailboxes", "Calendars"],
        description: "Shared mailboxes, calendars, and contacts help your team respond faster and stay organized.",
      },
      {
        title: "Backed Up and Supported",
        icon: "cloudDownload",
        tags: ["Backups", "Local support"],
        description:
          "Your email is protected against loss, and a local team is a phone call away if something goes wrong.",
      },
    ],
  },

  planning: {
    title: "Planning Before Migration:",
    description: "How We Protect Your Business Email",
    scenarios: [
      {
        title: "Review Your Current Setup",
        label: "How we start",
        heading: "Start With What You Have",
        description:
          "We look at your domain, current mailboxes, devices, and how your team uses email today. That shows what must be kept, what can be tidied up, and where the risks are.",
      },
      {
        title: "Choose the Right Platform",
        label: "Pick the right fit",
        heading: "Match the Platform to Your Business",
        description:
          "We recommend a platform based on your team size, tools and budget, and explain the trade-offs in plain language, so you pay for what you need.",
      },
      {
        title: "Plan the Migration",
        label: "Avoid downtime",
        heading: "Move Without Losing a Message",
        description:
          "We schedule the move for a quiet time, copy across your existing mail, calendars and contacts, and test before and after, so work carries on as normal.",
      },
      {
        title: "Secure Your Domain",
        label: "Protect your name",
        heading: "Stop Spoofing and Spam",
        description:
          "We configure the DNS records that prove your email is really yours, which helps stop impersonation and keeps your messages out of spam folders.",
      },
      {
        title: "Agree a Clear Plan",
        label: "No surprises",
        heading: "Know the Scope, Timeline and Cost",
        description:
          "You receive a written plan covering what will be done, when, who is affected, and what it costs, so everyone knows what to expect.",
      },
    ],
    included: {
      title: "What Our Email Review Covers",
      items: [
        "Domain and DNS: who controls your domain and how it is currently set up",
        "Mailboxes and users: accounts, aliases and shared mailboxes you need",
        "Devices and apps: phones, laptops and email programs your team uses",
        "Security gaps: spam filtering, sign-in protection and authentication records",
        "Data to move mail, calendars and contacts to migrate, and what to archive",
        "Backup and support needs: how email is protected and who looks after it",
      ],
    },
  },

  stack: {
    title: "Our Email and Hosting Platforms",
    description: "We choose reliable, widely supported platforms and set them up properly, so your email just works.",
    groups: [
      { title: "Email Platforms", icon: "envelope", tools: ["Microsoft 365", "Google Workspace", "hosted business email"] },
      {
        title: "Security",
        icon: "microchip",
        tools: ["spam and phishing filtering", "multi-factor authentication", "SPF, DKIM and DMARC"],
      },
      { title: "Migration and Backup", icon: "database", tools: ["mailbox migration", "email backup", "archiving"] },
      {
        title: "Domains and Hosting",
        icon: "server",
        tools: ["domain registration", "DNS management", "SSL certificates", "website hosting"],
      },
    ],
  },

  process: {
    title: "Our Business Email Process",
    steps: [
      {
        title: "Discovery and Audit",
        description: "We review your domain, mailboxes, devices, and email risks, then agree on what needs to happen.",
        image: { src: "/assets/images/shared/process/discovery-planning.webp", alt: "Team planning a project around a whiteboard" },
      },
      {
        title: "Platform and Plan",
        description: "We recommend the right platform and give you a written plan, timeline, and price.",
        image: { src: "/assets/images/shared/process/strategy-architecture.webp", alt: "Team mapping out a plan" },
      },
      {
        title: "Setup and Security",
        description:
          "We configure your mailboxes, domain records, and security settings, so everything is protected from day one.",
        image: { src: "/assets/images/shared/process/design-development.webp", alt: "Two people configuring systems across several monitors" },
      },
      {
        title: "Migration and Testing",
        description:
          "We move your mail, calendars and contacts, then test sending, receiving and devices before you switch over.",
        image: { src: "/assets/images/shared/process/testing-quality-assurance.webp", alt: "Reviewing test results across several monitors" },
      },
      {
        title: "Training, Backup and Support",
        description: "We help your team get started, set up backups, and stay on hand for questions, changes, and new staff.",
        image: { src: "/assets/images/shared/process/launch-support-maintenance.webp", alt: "Team supporting a business after setup" },
      },
    ],
  },

  industries: {
    title: "Business Email for Tasmanian Businesses",
    items: [
      {
        title: "Professional Services",
        description: "Secure, professional email for accountants, lawyers, consultants, and advisers who handle sensitive information.",
      },
      {
        title: "Trades and Local Services",
        description: "Simple, reliable email that works on phones and in the van, with shared mailboxes for quotes and enquiries.",
      },
      {
        title: "Health and Wellbeing",
        description: "Private, well-protected email for clinics and practitioners, with correct setups to reduce the risk of data leaks.",
      },
      {
        title: "Tourism and Hospitality",
        description: "Shared inboxes for bookings and enquiries, so no message gets missed in busy seasons.",
      },
      {
        title: "Retail and eCommerce",
        description: "Branded email addresses, reliable order emails, and good deliverability for customer messages.",
      },
      {
        title: "Community and Education",
        description: "Email for staff, volunteers and committees, with easy account changes as people come and go.",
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
          "We are based in Hobart, so you can call us or meet us in person. When something goes wrong with email, you speak to someone who knows your setup, not a call center.",
      },
      {
        title: "Honest Advice",
        description:
          "We recommend what suits your team size and budget, not the most expensive plan. If you only need a few mailboxes, we’ll keep them simple.",
      },
      {
        title: "One Team, Whole Solution",
        description:
          "Email, domains, hosting, website and on-site technical support all in one place, so no one has to chase another provider when something needs fixing.",
      },
    ],
  },

  faqDescription: "Clear answers about working with a local Hobart technology team.",

  faqs: [
    {
      q: "What is a business email?",
      a: "Business email uses your own domain name, for example name@yourbusiness.com.au, on a professional platform with security, backups, and support. It looks more credible and gives you more control than a free email account.",
    },
    {
      q: "Why shouldn’t I use a free Gmail or Outlook address for my business?",
      a: "Free addresses don’t build your brand, make it harder to control accounts when staff leave, and often lack business security and support. A business address on your own domain fixes all three.",
    },
    {
      q: "Should I choose Microsoft 365 or Google Workspace?",
      a: "Both are excellent. The best choice depends on the tools your team already uses, your budget, and how you work with documents and calendars. We recommend one after a short conversation about your business.",
    },
    {
      q: "Can you move my existing email without losing messages?",
      a: "Yes. We plan the move, copy across your mail, calendars and contacts, and test before and after, so your team keeps working normally. We also keep a backup before making changes.",
    },
    {
      q: "How long does an email migration take?",
      a: "Small businesses can often move within a day or two, while larger mailboxes take longer. We give you a realistic timeline after reviewing your setup, and we schedule the change for a quiet time.",
    },
    {
      q: "How do you keep our email secure?",
      a: "We set up spam and phishing filtering, multi-factor sign-in and the DNS records (SPF, DKIM and DMARC) that stop others impersonating your domain.",
    },
    {
      q: "How much does business email cost?",
      a: "Cost depends on the platform, number of users, and extras such as backup and archiving. Most plans are priced per user per month. We give you a clear proposal after your free email review.",
    },
    {
      q: "Do you provide support after setup?",
      a: "Yes. We help with new staff, password resets, device setup and any problems, and can visit your Hobart office if you need us on site.",
    },
  ],

  cta: {
    title: "Ready for Professional Business Email?",
    description:
      "Get a free review of your current email setup and a clear plan for moving to reliable, secure business email.",
    label: "Book Your Free Consultation",
  },

  enquiry: {
    title: "Let’s Build Something Amazing Together",
    description: "Share your details below and our team will get back to you shortly.",
    formTitle: "Drop Your Message",
    submitLabel: "Book my free slot",
  },
};
