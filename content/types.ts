/**
 * Where to save images in public/assets/images:
 * - home/: only used on the Home page
 * - services/<service id>/: that service's images. Its main image is cover.jpg, also shown on Home and About.
 * - shared/: sets used on several pages, or in the header and footer
 *
 * Give each new page its own folder. If another page starts using an image, move its set to shared/.
 */
export type ContentImage = { src: string; alt: string };

export type Faq = { q: string; a: string };
