import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | IT Services Hobart",
  description:
    "How IT Services Hobart collects, uses, discloses and protects your personal information under the Privacy Act 1988 (Cth) and the Australian Privacy Principles.",
  path: "/privacy-policy",
});

// Update this whenever the policy changes. Section 15 promises it.
const LAST_UPDATED = "17 December 2026";

const summary = [
  { label: "We collect", text: "Your name, email, phone and project details when you enquire." },
  { label: "We use it to", text: "Reply to you, quote, deliver services and improve our site." },
  { label: "We never", text: "Sell your personal information." },
  { label: "Your rights", text: "Ask to access or correct your information, or make a complaint." },
];

const link = "font-semibold text-orange-strong underline-offset-4 hover:underline";

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-4 flex flex-col gap-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden="true" className="mt-[.6em] size-2 shrink-0 rounded-full bg-orange" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** `nav` is the short name in the contents list; `title` heads the section. */
const sections: { id: string; nav: string; title: string; body: ReactNode }[] = [
  {
    id: "about",
    nav: "About this policy",
    title: "About this policy",
    body: (
      <p>
        IT Services Hobart (“we”, “us”, “our”) provides website, software, mobile app, digital marketing, email and
        hosting services from 111 Macquarie St, Hobart TAS 7000. We handle personal information in accordance with the
        Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs). This policy applies to our website
        (www.itserviceshobart.com.au) and to our dealings with prospective and existing clients.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    nav: "Information we collect",
    title: "Information we collect",
    body: (
      <>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-card bg-white p-5 md:p-6">
            <h3 className="font-bold text-ink">What you give us</h3>
            <p className="mt-2">
              Your name, email address, phone number, the service you’re interested in, your project details, and
              anything else you share by form, email, phone or in person. For clients, this also includes business
              contact and billing details.
            </p>
          </div>
          <div className="rounded-card bg-white p-5 md:p-6">
            <h3 className="font-bold text-ink">Collected automatically</h3>
            <p className="mt-2">
              Your IP address, browser and device type, pages viewed, referring site, and date and time of visit, plus
              how you interact with our pages (clicks and scrolling).
            </p>
          </div>
        </div>
        <p className="mt-5">
          We don’t intentionally collect sensitive information (such as health or financial details) through this
          website. Please don’t include it in your enquiry.
        </p>
      </>
    ),
  },
  {
    id: "how-we-collect",
    nav: "How we collect and hold it",
    title: "How we collect and hold it",
    body: (
      <>
        <p>
          We collect information directly from you, and automatically through cookies and analytics tools when you use
          our website. Information is held in secure, access-controlled systems provided by our hosting, email and
          business software providers.
        </p>
        <div className="mt-5 rounded-card border-2 border-orange bg-white p-5 md:p-6">
          <p className="eyebrow text-orange-strong">Collection notice for our enquiry forms</p>
          <p className="mt-2 text-ink">
            We collect your name, email, phone number and project details to respond to your enquiry, provide quotes
            and contact you about our services. If you don’t provide this information, we may not be able to respond.
            We may share it with service providers that help us operate, some of which are located overseas (see{" "}
            <a href="#overseas-disclosure" className={link}>section 06</a>). You can access or correct your
            information, or make a complaint, as described in this policy.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "why-we-use-it",
    nav: "Why we use it",
    title: "Why we collect, use and disclose it",
    body: (
      <List
        items={[
          "Respond to enquiries and book consultations",
          "Provide quotes and deliver, support and bill for our services",
          "Operate, secure and improve our website and services",
          "Measure and improve our advertising and marketing",
          "Send marketing communications where you’ve agreed or the law allows",
          "Comply with legal obligations and resolve disputes",
        ]}
      />
    ),
  },
  {
    id: "who-we-share-with",
    nav: "Who we share it with",
    title: "Who we share it with",
    body: (
      <>
        <p>We don’t sell your personal information. We may share it with:</p>
        <List
          items={[
            <>
              <strong className="text-ink">Service providers</strong> that help us run our business: website hosting
              (Vercel), analytics and advertising tools (Google Tag Manager, Google Ads and Microsoft Clarity), email
              and communication tools, and project and accounting software
            </>,
            <>
              <strong className="text-ink">Professional advisers</strong>, such as accountants and lawyers
            </>,
            <>
              <strong className="text-ink">Authorities</strong>, where required or authorised by law
            </>,
          ]}
        />
        <p className="mt-5">
          When we build or manage a system for a client, we handle personal information in it on that client’s behalf
          and under their instructions.
        </p>
      </>
    ),
  },
  {
    id: "overseas-disclosure",
    nav: "Overseas disclosure",
    title: "Overseas disclosure",
    body: (
      <p>
        Some of our service providers store or process information outside Australia. This includes the{" "}
        <strong className="text-ink">United States</strong> (for example Vercel, Google and Microsoft) and may include
        other countries where those providers operate. Before disclosing information overseas, we take reasonable steps
        to make sure the recipient handles it consistently with the APPs.
      </p>
    ),
  },
  {
    id: "cookies",
    nav: "Cookies and advertising",
    title: "Cookies, analytics and advertising",
    body: (
      <>
        <p>
          Our website uses cookies and similar technologies to make the site work, remember preferences, measure
          performance and understand how visitors use it:
        </p>
        <List
          items={[
            <>
              <strong className="text-ink">Google Tag Manager and Google Ads</strong> measure advertising performance,
              record conversions and, where enabled, show relevant ads to people who have visited our site
            </>,
            <>
              <strong className="text-ink">Microsoft Clarity</strong> helps us understand how visitors use our pages,
              including anonymised session recordings and heatmaps
            </>,
          ]}
        />
        <p className="mt-5">
          These providers may collect your IP address, device and browser details and pages viewed, and handle that
          information under their own privacy policies. You can control or disable cookies in your browser settings and
          manage Google ad personalisation at{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className={link}>
            adssettings.google.com
          </a>
          . Some features may not work if you disable cookies.
        </p>
      </>
    ),
  },
  {
    id: "direct-marketing",
    nav: "Direct marketing",
    title: "Direct marketing",
    body: (
      <p>
        We may contact you about our services by email, phone or SMS if you’ve consented or would reasonably expect it.
        Every marketing message includes a way to opt out, and you can also ask us at any time to stop contacting you
        using the details at the <a href="#contact" className={link}>end of this policy</a>.
      </p>
    ),
  },
  {
    id: "automated-decisions",
    nav: "Automated decisions",
    title: "Automated decision-making",
    body: (
      <p>
        We don’t use computer programs to make, or substantially assist in making, decisions that could reasonably be
        expected to significantly affect your rights or interests. If that changes, we will update this policy to
        describe the kinds of personal information used and the kinds of decisions involved.
      </p>
    ),
  },
  {
    id: "security",
    nav: "Security and breaches",
    title: "Security and data breaches",
    body: (
      <>
        <p>
          We take reasonable steps to protect personal information from misuse, interference, loss, and unauthorised
          access, modification or disclosure, including encrypted (HTTPS) connections, access controls and secure
          hosting. No method of transmission over the internet is completely secure, so we can’t guarantee absolute
          security.
        </p>
        <p className="mt-4">
          If a data breach is likely to result in serious harm to you, we will notify you and the Office of the
          Australian Information Commissioner (OAIC) as required by the Notifiable Data Breaches scheme.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    nav: "Retention",
    title: "Retention",
    body: (
      <p>
        We keep personal information only as long as needed for the purposes in this policy or as required by law. When
        it’s no longer needed, we take reasonable steps to destroy or de-identify it.
      </p>
    ),
  },
  {
    id: "access-and-correction",
    nav: "Access and correction",
    title: "Access and correction",
    body: (
      <p>
        You can ask for access to the personal information we hold about you, or ask us to correct it if it’s
        inaccurate, out of date or incomplete. Contact us using the <a href="#contact" className={link}>details below</a>.
        We’ll respond within a reasonable time (generally 30 days) and may need to verify your identity first. There’s
        no charge to make a request.
      </p>
    ),
  },
  {
    id: "anonymity",
    nav: "Anonymity",
    title: "Anonymity and pseudonyms",
    body: (
      <p>
        Where practical, you can deal with us anonymously or under a pseudonym, such as when browsing our website or
        asking a general question. We may need your details to provide quotes or services.
      </p>
    ),
  },
  {
    id: "complaints",
    nav: "Complaints",
    title: "Complaints",
    body: (
      <p>
        If you think we’ve breached the APPs or mishandled your personal information, please write to us. We’ll
        acknowledge your complaint, investigate and respond within a reasonable time. If you’re not satisfied, you can
        contact the OAIC at{" "}
        <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer" className={link}>
          www.oaic.gov.au
        </a>{" "}
        or on <a href="tel:1300363992" className={link}>1300 363 992</a>.
      </p>
    ),
  },
  {
    id: "changes",
    nav: "Changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. The latest version will always be on this page with its “Last
        updated” date.
      </p>
    ),
  },
];

const number = (i: number) => String(i + 1).padStart(2, "0");


export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative -mt-header overflow-hidden bg-charcoal pt-header pb-(--section-radius) text-white">
        <div className="shell relative py-10 md:py-14">
          <p className="eyebrow text-orange">Your Privacy Matters</p>
          <h1 className="heading-display">
            Privacy <span className="text-orange">Policy</span>
          </h1>
          <p className="lead mt-6 max-w-3xl text-white/90">
            How IT Services Hobart collects, uses, discloses and protects your personal information, in line with the
            Privacy Act 1988 (Cth) and the Australian Privacy Principles.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
            <li className="rounded-full border border-white/20 bg-white/10 px-4 py-2">
              Last updated: <time dateTime="2026-12-17">{LAST_UPDATED}</time>
            </li>
            <li className="rounded-full border border-white/20 bg-white/10 px-4 py-2">Hobart, Tasmania</li>
          </ul>
        </div>
      </section>

      {/* At a glance */}
      <section className="section section-curve relative -mt-(--section-radius) bg-white pb-[calc(var(--section-space)+var(--section-radius))]!">
        <div className="shell-content">
          <h2 className="sr-only">Privacy at a glance</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {summary.map((item) => (
              <li key={item.label} className="rounded-card border border-line bg-white p-5 shadow-card md:p-6">
                <p className="eyebrow text-orange-strong">{item.label}</p>
                <p className="mt-2 font-semibold text-ink">{item.text}</p>
              </li>
            ))}
          </ul>

          {/* Contents beside the policy from lg, where it stays in view; above it on smaller screens. */}
          <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-[280px_1fr] lg:gap-14">
            <nav aria-label="On this page" className="lg:sticky lg:top-[calc(var(--header-offset)+24px)] lg:max-h-[calc(100dvh-var(--header-offset)-48px)] lg:self-start lg:overflow-y-auto lg:rounded-card">
              <div className="rounded-card bg-cloud p-5 md:p-6">
                <p className="heading-label text-slate">On this page</p>
                <ol className="mt-3 flex flex-col">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="flex gap-3 py-1.5 font-semibold text-ink hover:text-orange-strong lg:py-1 lg:text-sm">
                        <span className="w-6 shrink-0 text-orange-strong tabular-nums">{number(i)}</span>
                        {s.nav}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <div className="flex flex-col gap-5">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="rounded-card bg-cloud p-5 md:p-8">
                  <h2 id={`${s.id}-title`} className="flex items-center gap-4 heading-card">
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-full bg-orange-strong text-base font-bold text-white"
                    >
                      {number(i)}
                    </span>
                    {s.title}
                  </h2>
                  <div className="body-text mt-4 text-slate">{s.body}</div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section id="contact" className="section section-curve relative -mt-(--section-radius) bg-charcoal text-white">
        <div className="shell-content grid items-start gap-6 md:grid-cols-2 md:gap-16">
          <h2 className="heading-xl text-balance">Questions About Your Privacy?</h2>
          <div>
            <p className="lead text-fog">Talk to our Hobart team. We’re happy to explain how we handle your information.</p>
            <ButtonLink href={site.email.href} className="mt-8">EMAIL OUR TEAM</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
