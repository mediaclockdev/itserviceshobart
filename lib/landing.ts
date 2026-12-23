/** Standalone ad landing pages: they have their own header and footer, and no site menu or enquiry popup. */
export const landingPaths = ["/mobile-app-development-tasmania", "/website-development-tasmania"] as const;

export type LandingPath = (typeof landingPaths)[number];

export const isLandingPath = (path: unknown): path is LandingPath => (landingPaths as readonly unknown[]).includes(path);

/** The images keep their file names from the PHP site: copy its static/landing folder to public/static/landing. */
export const landingImage = (file: string) => `/static/landing/${file}`;

/** Phone number shown on the landing pages. Different from the rest of the site. */
export const landingPhone = { label: "03 9016 4442", href: "tel:0390164442" };
