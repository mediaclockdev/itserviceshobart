import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | IT Services Hobart",
  description: "Get in touch with IT Services Hobart about websites, apps, software, hosting, marketing and IT support.",
};

const cards = [
  { title: "Hobart", lines: ["Tasmania, Australia", "Local service and onsite support"] },
  { title: "Email", href: "mailto:info@itserviceshobart.com.au", lines: ["info@itserviceshobart.com.au"] },
  { title: "Phone", href: "tel:+61410576590", lines: ["0410 576 590"] },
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
      <section className="bg-charcoal text-white">
        <div className="shell flex min-h-[420px] items-end justify-between gap-6 pt-24 pb-16 md:min-h-[520px]">
          <div>
            <h1 className="heading-display">Let’s Talk</h1>
            <a href="#contact-form" aria-label="Jump to contact form" className="mt-7 block text-5xl leading-none">↓</a>
          </div>
          <a href="#contact-form" className="btn btn-ghost hidden md:inline-grid">LET’S TALK</a>
        </div>
      </section>

      {/* Contact details */}
      <section className="section">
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
                  c.href ? (
                    <a key={l} href={c.href} className="block text-lg text-slate break-words hover:text-orange md:text-xl">{l}</a>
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
            <div className="flex flex-col gap-4">
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0} className="group rounded-[22px] border border-white/15 bg-white/[.035]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="px-5 pb-6 text-[15px] leading-6 text-fog">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="heading-lg">Let’s Work Together</h2>
            <p className="mt-6 mb-10 max-w-md text-lg text-fog">
              Have a project in mind? We’d love to hear about it. Let’s create something useful together.
            </p>
            <a href="#contact-form" className="btn btn-ghost self-start">TELL US ABOUT YOUR PROJECT</a>
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="contact-form" className="section scroll-mt-4">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="heading-lg">Let’s Connect!</h2>
            <p className="mt-8 text-2xl leading-snug text-slate md:text-[28px]">
              Use the form below, or send us an email at{" "}
              <a href="mailto:info@itserviceshobart.com.au" className="text-navy underline decoration-orange underline-offset-4">
                info@itserviceshobart.com.au
              </a>
            </p>
          </div>
          <div>
            <ContactForm />
            <p className="mt-6 text-sm text-slate">
              By submitting this form, you agree that IT Services Hobart may contact you about this enquiry.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
