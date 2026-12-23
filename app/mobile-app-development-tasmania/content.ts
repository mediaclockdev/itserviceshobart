export const heroWords = [["Let’s", "Build"], ["Your", "App"]];

/** `x` is the phone's place either side of the middle one. */
export const heroApps = [
  { image: "total.webp", alt: "Total Inspections app — inspector home screen", width: 363, height: 999, x: -2 },
  { image: "karkab-lefttilted.png", alt: "Karkab karaoke app — artists screen", width: 375, height: 998, x: -1 },
  { image: "middle.webp", alt: "Photo organiser app — welcome screen", width: 460, height: 1008, x: 0 },
  { image: "newworld-righttilted.png", alt: "NEUWORLD fashion app — home screen", width: 371, height: 984, x: 1 },
  { image: "hazard.webp", alt: "Mining safety app — hazard report dashboard", width: 366, height: 991, x: 2 },
];

export const stats = [
  { value: "50", suffix: "+", label: "Apps delivered" },
  { value: "98", suffix: "%", label: "Client retention" },
  { value: "100", suffix: "%", label: "Code ownership" },
  { value: "4.9", suffix: "★", label: "Reviews" },
];

const logos = {
  fnd: { image: "fnd.webp", alt: "FND Australia Support Services Inc", width: 123 },
  tasmanian: { image: "tasmanian.webp", alt: "Tasmanian Government", width: 146 },
  australia: { image: "australia.webp", alt: "The Australia Today", width: 146 },
  victoria: { image: "victoria.webp", alt: "Victoria State Government", width: 224 },
  keycon: { image: "keycon.webp", alt: "Keycon Constructions", width: 228 },
  quickkey: { image: "quickkey.webp", alt: "Quick Key", width: 306 },
  curious: { image: "curious.webp", alt: "Curious Beee", width: 293 },
  onestop: { image: "onestop.webp", alt: "One Stop Utilities", width: 250 },
  west: { image: "west.webp", alt: "West Coast Council", width: 138 },
  instro: { image: "instro.webp", alt: "Instro West", width: 225 },
  scafold: { image: "scafold.webp", alt: "Australian Scaffold", width: 307 },
};

/** The two halves of the scrolling logo strip. */
export const logoRows = [
  [logos.fnd, logos.tasmanian, logos.australia, logos.victoria, logos.keycon, logos.quickkey, logos.curious, logos.onestop],
  [logos.fnd, logos.west, logos.instro, logos.scafold, logos.tasmanian, logos.australia, logos.victoria, logos.keycon],
];

export const cases = [
  { tag: "Fashion · Ecommerce", title: "NEUWORLD Fashion", line: "NEUWORLD fashion eCommerce store designed to deliver a seamless & engaging shopping experience.", facts: [["Platforms", "Mobile + web"], ["Site visibility", "Real-time"]], image: "karkabmc.png" },
  { tag: "Property · Field teams", title: "Total Inspections", line: "Photos and notes captured on site, finished inspection reports sent from the phone.", facts: [["Platforms", "iOS + Android"], ["Report sharing", "Instant"]], image: "totalins.webp" },
  { tag: "Marketplace", title: "Rental Marketplace", line: "Owners list, renters book and pay — the whole rental in one app.", facts: [["Platforms", "Mobile + web"], ["Bookings & payments", "In-app"]], image: "market.webp" },
  { tag: "Retail · Orders", title: "Shelynx", line: "Shop, pay and track every order, with an admin panel running the day behind it.", facts: [["Platforms", "Mobile + admin"], ["Order tracking", "Live"]], image: "shelynx.webp" },
  { tag: "karaoke app", title: "Karkab App", line: "The goal was to build a focused karaoke app for iOS and Android, designed specifically for Sudanese users.", facts: [["Platforms", "iOS + Android"], ["Watch data sync", "Wearables"]], image: "karkabslide.png" },
  { tag: "Consumer · Subscriptions", title: "Photo Storage App", line: "Upload, sort and share photos, with credits and subscriptions built in.", facts: [["Platforms", "iOS + Android"], ["Purchases", "In-app"]], image: "transaction.webp" },
];

export const steps = [
  { title: "Discover", text: "A free call about your idea.", get: "Fixed price & dates" },
  { title: "Design", text: "A prototype you can tap through.", get: "Clickable prototype" },
  { title: "Build", text: "Short sprints, shown as we go.", get: "A build every week" },
  { title: "Launch", text: "Submitted to both stores.", get: "Live on iOS & Android" },
];

const google = "google-logo-history-png-2603.png";

export const reviews = [
  { name: "Samara Jane", image: google, text: "I am really impressed with the communication throughout the project and the team's ability to adapt to changes when needed. The website looks fantastic and is easy to navigate and use. I really appreciate the team's guidance and support and look forward to working with them on future projects." },
  { name: "Sajin Gurung", image: google, text: "Excellent service and helpful staff. Consistent high quality, customer-centred approach to service. I think IT Service is a model IT tech support professional. Many, many thanks once again! Simply a great affordable and professional service. Recommended!" },
  { name: "Makke Prasanna", image: google, text: "Professionalism, Quality, Responsiveness, Value Great service and customer care. I'm using IT Service for 2 years and had no issues with the service. I love their 24x7 customer support. Great value for money too. I would say I prefer Media clock over IT support considering their pleasant service." },
  { name: "Adam Woodberry", image: "clutch2.png", text: "Their passion for detail, client interaction, and progress is impressive." },
];

export const faqs = [
  { question: "How much does mobile app development cost?", answer: "The cost depends on factors such as application complexity, required features, UI/UX design requirements, third-party integrations, and ongoing support scope. Contact us to discuss your requirements and receive a clear project estimate." },
  { question: "Can a mobile application integrate with our existing business software?", answer: "Potentially, yes. Integration depends on the specific software involved, available REST/GraphQL APIs, database access permissions, and technical compatibility. We assess these during initial planning." },
  { question: "How long does it take to develop a mobile application?", answer: "The timeline depends on overall project scope, feature complexity, custom integrations, and QA testing cycles. Small MVP projects can take 6-10 weeks, while larger complex enterprise apps require longer." },
  { question: "Do you provide ongoing mobile app maintenance?", answer: "Yes, we discuss structured maintenance agreements including bug fixes, OS updates, security patches, troubleshooting, and future feature expansion according to your app's needs." },
  { question: "Can you improve or upgrade an existing mobile application?", answer: "Existing apps are often suitable for UI/UX redesigns, performance optimisations, feature additions, or codebase upgrades. We audit your existing codebase to recommend the best path forward." },
];
