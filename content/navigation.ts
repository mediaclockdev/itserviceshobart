// Header menu content.

/** Each service is [icon file, title, description, link]. Without a link, it goes to the core service's page (see serviceHref). */
export const serviceCategories = [
  {
    key: "mobile",
    icon: "/assets/icons/services/mobile-app-development.svg",
    label: "Mobile App Development",
    visual: { src: "/assets/images/shared/projects/neuworld.png", label: "Mobile App Development" },
    services: [
      ["/assets/icons/services/mobile-app-development.svg", "Mobile App Development", "Custom apps for iPhone and Android"],
      ["/assets/icons/services/cross-platform-app-development.svg", "Cross-Platform App Development", "One app that runs on every phone", "/cross-platform-app-development-hobart"],
      ["/assets/icons/services/ios-app-development.svg", "iOS App Development", "Native apps for iPhone and iPad", "/ios-app-development-hobart"],
      ["/assets/icons/services/android-app-development.svg", "Android App Development", "Native apps for Android devices", "/android-app-development-hobart"],
    ],
  },
  {
    key: "web",
    icon: "/assets/icons/services/web-and-software-development.svg",
    label: "Web & Software Development",
    visual: { src: "/assets/images/shared/projects/holistic-wellbeing.png", label: "Web & Software Development" },
    services: [
      ["/assets/icons/services/website-development.svg", "Website Development", "Fast, scalable business websites", "/website-development-hobart"],
      ["/assets/icons/services/web-application-development.svg", "Web Application Development", "Purpose-built browser-based systems", "/web-application-development-hobart"],
      ["/assets/icons/services/ecommerce-development.svg", "eCommerce Development", "Online stores built to sell", "/ecommerce-development-hobart"],
      ["/assets/icons/services/custom-software-development.svg", "Custom Software Development", "Tools shaped around how you work", "/custom-software-development-hobart"],
      ["/assets/icons/services/ui-ux-design.svg", "UI/UX Design", "Clear, easy-to-use screens", "/ui-ux-design-hobart"],
    ],
  },
  {
    key: "marketing",
    icon: "/assets/icons/services/digital-marketing.svg",
    label: "Digital Marketing",
    visual: { src: "/assets/images/shared/projects/karkab.webp", label: "Digital Marketing" },
    services: [
      ["/assets/icons/services/digital-marketing.svg", "Digital Marketing", "Campaigns built to attract real enquiries"],
      ["/assets/icons/services/seo-services.svg", "SEO Services", "Improve visibility in local search", "/seo-services-hobart"],
      ["/assets/icons/services/performance-marketing.svg", "Performance Marketing", "Paid ads measured on results", "/performance-marketing-hobart"],
      ["/assets/icons/services/social-media-marketing.svg", "Social Media Marketing", "Content that builds your audience", "/social-media-marketing-hobart"],
    ],
  },
  {
    key: "email",
    icon: "/assets/icons/services/business-email-and-hosting.svg",
    label: "Business Email & Hosting",
    visual: { src: "/assets/images/shared/menu/support-maintenance.png", label: "Business Email & Hosting" },
    services: [
      ["/assets/icons/services/business-email-solutions.svg", "Business Email Solutions", "Professional, secure business email", "/business-email-solutions-hobart"],
      ["/assets/icons/services/web-hosting-services.svg", "Web Hosting Services", "Fast, managed and dependable hosting", "/web-hosting-services-hobart"],
      ["/assets/icons/services/domain-registration-and-management.svg", "Domain Registration & Management", "Register, renew and manage domains", "/domain-registration-hobart"],
    ],
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/#blog-insights", label: "Blogs" },
  { href: "/contact-us", label: "Contact" },
];
