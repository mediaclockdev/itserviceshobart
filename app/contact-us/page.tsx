import type { Metadata } from "next";
import HeroImage from "@/components/sections/HeroImage";
import { ArrowIcon } from "@/components/ui/icons";
import EnquirySection from "@/components/sections/EnquirySection";
import { ButtonLink } from "@/components/ui/Button";
import FaqList from "@/components/ui/FaqList";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us | IT Services Hobart",
  description: "Get in touch with IT Services Hobart about websites, apps, software, hosting, marketing and IT support.",
  path: "/contact-us",
});

type Line = string | { label: string; href: string };

const cards: { title: string; lines: Line[] }[] = [
  { title: "Hobart", lines: ["111 Macquarie St, Hobart TAS 7000, Australia", "Local service and onsite support"] },
  { title: "Email", lines: [site.email] },
  { title: "Phone", lines: [site.phone, site.landline] },
  { title: "Services", lines: ["Web, apps, software, hosting, marketing and IT support"] },
];

const faqs = [
  {
    q: "How quickly can we start discussing my project?",
    a: "Send the project details through the form and IT Services Hobart will respond to arrange an initial discussion. The first session is used to understand the goals, scope, users, timeline and likely delivery approach.",
  },
  {
    q: "What information should I include in my enquiry?",
    a: "Include the service required, the business problem, important features, preferred launch timing, available content or designs and an approximate budget range if one has been established.",
  },
  {
    q: "Can you review an existing website, app or software system?",
    a: "Yes. Existing products can be reviewed for usability, performance, maintainability, hosting, security and opportunities for practical improvement.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative -mt-header overflow-hidden bg-charcoal pt-header pb-(--section-radius) text-white">
        <HeroImage />
        <div className="shell relative flex min-h-[400px] flex-col items-start justify-center py-10">
          <h1 className="heading-display">Let’s Talk</h1>
          <span aria-hidden className="mt-8 block h-px w-28 bg-linear-to-r from-white/60 to-transparent" />
          <div className="mt-10 flex items-center gap-8">
            <ButtonLink href="#contact-form" variant="ghost">LET’S TALK</ButtonLink>
            <a href="#contact-form" aria-label="Jump to contact form" className="block leading-none">
              <ArrowIcon className="size-10 rotate-90" strokeWidth="1.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Contact details */}
      <section className="section section-curve relative -mt-(--section-radius) bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="heading-lg">Contact</h2>
            <p className="mt-6 max-w-md text-xl leading-snug tracking-tight text-slate md:text-[26px]">
              Local Hobart support, clear communication and practical help for your next digital project.
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            {cards.map((c) => (
              <article key={c.title} className="border-t border-line pt-8">
                <h3 className="heading-card mb-5">{c.title}</h3>
                {c.lines.map((l) =>
                  typeof l === "object" ? (
                    <a key={l.label} href={l.href} className="block py-2 text-lg wrap-anywhere text-slate hover:text-orange md:text-xl lg:py-0">{l.label}</a>
                  ) : (
                    <p key={l} className="text-lg text-slate md:text-xl">{l}</p>
                  ),
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + CTA */}
      <section className="rounded-t-[42px] bg-charcoal pt-20 pb-24 text-white">
        <div className="shell grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="heading-lg">FAQ</h2>
            <p className="mt-6 mb-11 text-[17px] text-fog">Got a specific question? Contact us.</p>
            <FaqList items={faqs} tone="dark" />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="heading-lg">Let’s Work Together</h2>
            <p className="mt-6 mb-10 max-w-md text-lg text-fog">
              Have a project in mind? We’d love to hear about it. Let’s create something useful together.
            </p>
            <ButtonLink href="#contact-form" variant="ghost" className="self-start">TELL US ABOUT YOUR PROJECT</ButtonLink>
          </div>
        </div>
      </section>

      {/* Form */}
      <EnquirySection
        id="contact-form"
        title="Let’s Build Something Amazing Together"
        description="Share your details below and our team will get back to you shortly."
        formTitle="Drop Your Message"
        submitLabel="Book my free slot"
      />
    </>
  );
}
