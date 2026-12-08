// Header menu content.

/** Each service is [icon, title, description, link]. Without a link, it goes to the core service's page (see serviceHref). */
export const serviceCategories = [
  {
    key: "mobile",
    icon: "M",
    label: "Mobile App Development",
    visual: { src: "/assets/images/shared/projects/neuworld.png", label: "Mobile App Development" },
    services: [
      ["◫", "Mobile App Development", "Custom apps for iPhone and Android"],
      ["⇄", "Cross-Platform App Development", "One app that runs on every phone", "/cross-platform-app-development-hobart"],
      ["◇", "iOS App Development", "Native apps for iPhone and iPad", "/ios-app-development-hobart"],
      ["▣", "Android App Development", "Native apps for Android devices", "/android-app-development-hobart"],
    ],
  },
  {
    key: "web",
    icon: "W",
    label: "Web & Software Development",
    visual: { src: "/assets/images/shared/projects/holistic-wellbeing.png", label: "Web & Software Development" },
    services: [
      ["⌘", "Website Development", "Fast, scalable business websites", "/website-development-hobart"],
      ["▦", "Web Application Development", "Purpose-built browser-based systems", "/web-application-development-hobart"],
      ["◎", "eCommerce Development", "Online stores built to sell", "/ecommerce-development-hobart"],
      ["⚙", "Custom Software Development", "Tools shaped around how you work", "/custom-software-development-hobart"],
      ["✦", "UI/UX Design", "Clear, easy-to-use screens", "/ui-ux-design-hobart"],
    ],
  },
  {
    key: "marketing",
    icon: "D",
    label: "Digital Marketing",
    visual: { src: "/assets/images/shared/projects/karkab.webp", label: "Digital Marketing" },
    services: [
      ["◉", "Digital Marketing", "Campaigns built to attract real enquiries"],
      ["↗", "SEO Services", "Improve visibility in local search"],
      ["▥", "Performance Marketing", "Paid ads measured on results"],
      ["◌", "Social Media Marketing", "Content that builds your audience"],
    ],
  },
  {
    key: "email",
    icon: "E",
    label: "Business Email & Hosting",
    visual: { src: "/assets/images/shared/menu/support-maintenance.png", label: "Business Email & Hosting" },
    services: [
      ["✉", "Business Email Solutions", "Professional, secure business email"],
      ["☁", "Web Hosting Services", "Fast, managed and dependable hosting"],
      ["◆", "Domain Registration & Management", "Register, renew and manage domains"],
    ],
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/#blog-insights", label: "Blogs" },
  { href: "/contact-us", label: "Contact" },
];
