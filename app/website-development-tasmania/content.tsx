import type { ReactNode } from "react";
import type { Solution } from "@/components/landing/SolutionTabs";

export const projects = [
  { image: "AWDW1.png", category: "Kingston, Tasmania-based Telecommunications Contractor", title: "AWDW Solutions", line: "Tasmanian telecom contractor for Wi-Fi, radio & tower services." },
  { image: "RFFADA1.png", category: "Non Profit", title: "RFFADA", line: "Hobart, Tasmania-based national FASD charity." },
  { image: "newim1.png", category: "Health & Professional Services", title: "Samara Jane", line: "NSW-based holistic wellness platform." },
  { image: "project-2.png", category: "Ecommerce & Style", title: "Neuworld", line: "Neu World Online Clothing store." },
  { image: "project-3.png", category: "Fashion & Trends", title: "Nail Nook", line: "Cooranbong, NSW-based nail salon." },
  { image: "project-1.png", category: "Pet & Accessories", title: "The Barn", line: "Family-run Heathcote, VIC store for farm, horse & pet supplies" },
];

export const processSteps = [
  { title: "Discover & Understand", text: "We learn your business, customers and goals so every decision drives results." },
  { title: "Strategy & Planning", text: "A clear plan, transparent quote and agreed milestones. No surprises." },
  { title: "Design & Build", text: "A custom design that brings your brand to life, refined with your feedback until it’s right." },
  { title: "Launch & grow", text: "We launch, track your enquiries and keep improving as your business grows." },
];

export const reviews = [
  { name: "Samara Jane", initials: "SJ", tone: "", text: "I am really impressed with the communication throughout the project and the team's ability to adapt to changes when needed. The website looks fantastic and is easy to navigate and use. I really appreciate the team's guidance and support and look forward to working with them on future projects." },
  { name: "Sajin Gurung", initials: "SG", tone: "wl-avatar-purple", text: "Excellent service and helpful staff. Consistent high quality, customer-centred approach to service. I think IT Service is a model IT tech support professional. Many, many thanks once again! Simply a great affordable and professional service. Recommended!" },
  { name: "Makke Prasanna", initials: "MP", tone: "wl-avatar-orange", text: "Professionalism, Quality, Responsiveness, Value. Great service and customer care. I'm using IT Service for 2 years and had no issues with the service. I love their 24x7 customer support. Great value for money too." },
  { name: "Adam Woodberry", initials: "AW", tone: "wl-avatar-green", text: "Their passion for detail, client interaction, and progress is impressive." },
];

export const solutions: Solution[] = [
  {
    tab: "Custom Websites",
    title: "Custom websites built to reflect your brand and bring in more enquiries.",
    description: "Customized design and development that reflects your brand and makes it easy for customers to take the next step.",
    benefits: ["Original design and development", "Clear page layouts and calls to action", "Fast, mobile-first builds with SEO-friendly"],
    image: "custom.png",
    alt: "Developer writing code across several screens",
  },
  {
    tab: "WordPress Development",
    title: "Flexible, fast websites you can easily manage yourself.",
    description: "Flexible, easy-to-manage sites you can update yourself, built clean and fast.",
    benefits: ["Flexible, easy-to-manage sites", "Custom themes and plugins", "Clean, lightweight code"],
    image: "wordpress.png",
    alt: "Team reviewing a WordPress website on a monitor",
  },
  {
    tab: "Ecommerce & WooCommerce",
    title: "Online stores that make it easy for customers to buy.",
    description: "Online stores with smooth checkouts, secure payments and the integrations you need to sell with confidence.",
    benefits: ["Online stores with smooth, secure checkouts", "Product, shipping, inventory and tax set-up", "Integrations with marketing tools"],
    image: "ecommerce.png",
    alt: "Online store open on a tablet",
  },
  {
    tab: "Website Redesign",
    title: "Turn an outdated website into your best salesperson.",
    description: "Already have a site? We rebuild what isn’t working and keep what is, improving speed, layout and enquiry flow.",
    benefits: ["A review of your current site", "A fresh look and improved layout", "Safe migration with no lost pages or broken links"],
    image: "redesign.png",
    alt: "Monitor comparing an old website with its redesign",
  },
  {
    tab: "Web Apps & Integrations",
    title: "Connect your systems and save your team time.",
    description: "Booking systems, customer portals, CRM and API connections that work with the tools you already use.",
    benefits: ["Customer portals, booking systems and online calculators built around your process", "CRM, payment and third-party API connections", "Automation of repetitive tasks to save your team time"],
    image: "web.png",
    alt: "Tracking dashboard web app on a tablet",
  },
  {
    // The description and benefits repeat Website Redesign, as on the PHP page.
    tab: "Support & Maintenance",
    title: "Keep your website secure, fast and up to date.",
    description: "Already have a site? We rebuild what isn’t working and keep what is, improving speed, layout and enquiry flow.",
    benefits: ["A review of your current site", "A fresh look and improved layout", "Safe migration with no lost pages or broken links"],
    image: "support.png",
    alt: "Website support and maintenance dashboard on a monitor",
  },
];

export const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "What makes IT Services Hobart different from other agencies?",
    answer: <p>With over 12 years of industry experience, we’re not just developers, we’re local digital partners. Our try before you buy approach lets you preview your design before we begin development. Plus, our affordable, transparent pricing ensures you get premium quality without breaking your budget.</p>,
  },
  {
    question: "What does your web development process include?",
    answer: <p>Our process starts with an in-depth consultation to understand your business goals and audience. Then we move to design, development, and testing using modern frameworks. Finally, we deploy the website and provide ongoing maintenance and optimization. Every stage is transparent and customized to your needs, ensuring a seamless and scalable digital solution.</p>,
  },
  {
    question: "How long does it take to develop a website?",
    answer: <p>The timeline depends on project size and complexity. Typically, a basic business website takes 4–6 weeks, while custom or eCommerce sites may take 8–12 weeks, including design, coding, and quality testing. We always provide a clear timeline before starting.</p>,
  },
  {
    question: "Which technologies and frameworks do you use?",
    answer: (
      <>
        <p>We build websites using the latest tech stacks such as MERN, MEAN, and LAMP, known for their performance and scalability. Our core stack includes:</p>
        <p>
          <b>Frontend:</b> HTML5, CSS3, JavaScript, React, Angular, Vue.js<br />
          <b>Backend:</b> Node.js, PHP, Laravel, Python<br />
          <b>Database:</b> MySQL, MongoDB, PostgreSQL<br />
          <b>CMS:</b> WordPress, WooCommerce, Shopify
        </p>
      </>
    ),
  },
  {
    question: "Will my website be mobile-friendly and SEO-optimized?",
    answer: <p>Absolutely. Every website we build is fully responsive, adapting seamlessly to all screen sizes. We also implement on-page SEO strategies meta titles, schema markup, image alt tags, and optimized page speed to help your site rank higher in Hobart and beyond.</p>,
  },
];
