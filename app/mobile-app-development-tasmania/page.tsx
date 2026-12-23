import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import LandingForm from "@/components/landing/LandingForm";
import { LandingFooter, PhoneGlyph } from "@/components/landing/LandingShared";
import MobileLandingShell from "@/components/landing/MobileLandingShell";
import ReviewSlider from "@/components/landing/ReviewSlider";
import WorkCarousel from "@/components/landing/WorkCarousel";
import { cn } from "@/lib/cn";
import { limits } from "@/lib/enquiry/config";
import { landingImage, landingPhone } from "@/lib/landing";
import { pageMetadata } from "@/lib/seo";
import { stores, technologies } from "./brands";
import { cases, faqs, heroApps, heroWords, logoRows, reviews, stats, steps } from "./content";
import "./mobile-landing.css";

const path = "/mobile-app-development-tasmania";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

/** An ad page, kept out of search as it was on the PHP site. */
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Mobile App Development Tasmania | IT Services Hobart",
    description: "Custom iOS and Android app development for Tasmanian businesses. Fixed scope, fixed price, you own the code. Book a free discovery call.",
    path,
  }),
  robots: { index: false, follow: false },
};

const vars = (values: Record<`--${string}`, number>) => values as CSSProperties;

function ModalButton({ className, children }: { className: string; children: ReactNode }) {
  return <button type="button" className={className} data-open-modal aria-haspopup="dialog">{children}</button>;
}

const NDA = "Your idea is protected by our Non-Disclosure Agreement (NDA).";

/** The same form sits in the closing section and in the popup, which style their rows differently. */
function AppIdeaForm({ popup = false }: { popup?: boolean }) {
  const name = <input type="text" name="name" aria-label="Your name" placeholder="Your Name*" autoComplete="name" maxLength={limits.name} required />;
  const idea = <textarea name="project" aria-label="Your app idea" rows={3} minLength={10} maxLength={180} placeholder="What’s your app idea?" />;
  const group = popup ? "lp-form-group" : undefined;
  return (
    <LandingForm
      page={path}
      purpose="Mobile App Development"
      submitClassName={cn("lp-btn lp-btn-dark lp-btn-block", popup && "lp-modal-submit")}
      submitLabel="Request My Free Call"
      note={
        popup ? (
          <p className="lp-modal-note">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>{NDA}</span>
          </p>
        ) : (
          <p className="lp-form-note">{NDA}</p>
        )
      }
    >
      {popup ? <div className={group}>{name}</div> : name}
      <div className={popup ? "lp-modal-row" : "lp-form-row"}>
        <div className={group}>
          <input type="tel" name="phone" aria-label="Phone number" placeholder="Phone Number*" autoComplete="tel-national" required />
        </div>
        <div className={group}>
          <input type="email" name="email" aria-label="Email address" placeholder="Email*" autoComplete="email" maxLength={limits.email} required />
        </div>
      </div>
      {popup ? <div className={group}>{idea}</div> : idea}
    </LandingForm>
  );
}

export default function MobileAppLandingPage() {
  return (
    <MobileLandingShell
      className={`mobile-landing ${jakarta.variable}`}
      modalForm={<AppIdeaForm popup />}
    >
      <header className="lp-header">
        <div className="lp-container lp-header-inner">
          <a className="lp-logo" href="#" aria-label="Scroll to top">
            <Image src={landingImage("logoit.png")} alt="IT Services Hobart" width={261} height={36} preload />
          </a>
          <div className="lp-header-actions">
            {/* Shows one number but dials another, as on the PHP page. */}
            <a className="lp-header-phone lp-header-phone--landline" href="tel:0410576590" aria-label="Call 0410 576 590">
              <PhoneGlyph />
              <span>{landingPhone.label}</span>
            </a>
            <ModalButton className="lp-btn lp-header-cta">Free Consultation</ModalButton>
          </div>
        </div>
      </header>

      <div className="lp-main lp2-main">
        <section className="lp2-hero">
          <div className="lp-container lp2-hero-copy">
            <h1>
              {heroWords[0].map((word, i) => <span key={word}><span className="lp2-w" style={vars({ "--i": i })}>{word}</span> </span>)}
              <span className="lp2-accent">
                {heroWords[1].map((word, i) => <span key={word}><span className="lp2-w" style={vars({ "--i": i + 2 })}>{word}</span> </span>)}
              </span>
            </h1>
            <p className="lp2-hero-lead">Design, develop and launch with IT Services Hobart.</p>
            <div className="lp2-hero-ctas">
              <ModalButton className="lp-btn lp-btn-primary">Book a Free Discovery Call</ModalButton>
            </div>
          </div>

          <div className="lp2-reel">
            <div className="lp2-reel-pin">
              <ul className="lp2-apps">
                {heroApps.map(({ image, alt, width, height, x }) => (
                  <li key={image} className="lp2-app" style={vars({ "--pw": width, "--x": x, "--d": Math.abs(x) })}>
                    <Image src={landingImage(image)} alt={alt} width={width} height={height} preload={x === 0} loading={x === 0 ? undefined : "eager"} />
                  </li>
                ))}
              </ul>
            </div>
            <ul className="lp2-reel-stats" aria-label="IT Services Hobart in numbers">
              {stats.map(({ value, suffix, label }) => (
                <li key={label} className="lp2-reel-stat">
                  <strong><span data-lp2-count={value}>{value}</span><em>{suffix}</em></strong>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="lp2-logos" aria-labelledby="lp2-logos-title">
          <div className="lp-container">
            <h2 id="lp2-logos-title" className="lp2-big-title lp2-logos-title" data-lp2-reveal>
              <span>Australian App Developers</span> Happy Clients
            </h2>
          </div>
          <div className="lp2-marquee">
            <div className="lp2-marquee-track">
              {logoRows.map((row, i) => (
                <ul key={i} className="lp2-marquee-row" aria-hidden={i > 0}>
                  {row.map(({ image, alt, width }) => (
                    <li key={image}><Image src={landingImage(image)} alt={alt} width={width} height={209} loading="eager" /></li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        <section className="lp2-work" aria-labelledby="lp2-work-title">
          <div className="lp-container">
            <h2 id="lp2-work-title" className="lp2-big-title" data-lp2-reveal><span>Recent Work,</span> Real Businesses.</h2>
          </div>
          <WorkCarousel label="Apps we have built" count={cases.length}>
            {cases.map(({ tag, title, line, facts, image }) => (
              <li key={title} className="lp2-case">
                <div className="lp2-case-copy">
                  <p className="lp2-case-tag">{tag}</p>
                  <h3>{title}</h3>
                  <p className="lp2-case-line">{line}</p>
                  <dl className="lp2-case-facts">
                    {facts.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}
                  </dl>
                  <ModalButton className="lp2-case-link">Build something like this <span aria-hidden="true">→</span></ModalButton>
                </div>
                <div className="lp2-case-media">
                  <div className="lp2-phone lp2-case-phone">
                    <Image src={landingImage(image)} alt={`${title} screen`} width={404} height={900} />
                  </div>
                </div>
              </li>
            ))}
          </WorkCarousel>
          <div className="lp-container lp2-work-foot" data-lp2-reveal>
            <p>Mining, property, healthcare, retail and more. What are you building?</p>
            <ModalButton className="lp-btn lp2-pill">Tell Us Your Idea</ModalButton>
          </div>
        </section>

        <section className="lp2-pillars" aria-labelledby="lp2-pillars-title">
          <div className="lp-container">
            <h2 id="lp2-pillars-title" className="lp2-big-title" data-lp2-reveal><span>From Idea to App Store,</span> One Team.</h2>
            <ul className="lp2-pillar-grid">
              <li className="lp2-pillar lp2-pillar--design" data-lp2-reveal>
                <div className="lp2-pillar-copy"><h3>Design</h3><p>Wireframes and a prototype you can tap.</p></div>
                <div className="lp2-pillar-visual">
                  <Image className="lp2-pillar-photo" src={landingImage("pc.webp")} alt="User journey sticky notes, wireframe sketches and app screens on a designer’s desk" width={1024} height={572} />
                </div>
              </li>
              <li className="lp2-pillar lp2-pillar--build" data-lp2-reveal>
                <div className="lp2-pillar-copy"><h3>Build</h3><p>A demo build on your phone every week.</p></div>
                <div className="lp2-pillar-visual">
                  <ul className="lp2-pillar-tech">
                    {technologies.map(({ name, icon }) => <li key={name}>{icon}<span>{name}</span></li>)}
                  </ul>
                </div>
              </li>
              <li className="lp2-pillar lp2-pillar--launch" data-lp2-reveal>
                <div className="lp2-pillar-copy"><h3>Launch</h3><p>App Store and Google Play. You own it.</p></div>
                <div className="lp2-pillar-visual">
                  <ul className="lp2-pillar-stores">
                    {stores.map(({ name, note, icon }) => <li key={name}>{icon}<span><strong>{name}</strong>{note}</span></li>)}
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="lp2-steps" aria-labelledby="lp2-steps-title">
          <div className="lp-container">
            <h2 id="lp2-steps-title" className="lp2-big-title" data-lp2-reveal><span>Idea to Launch,</span> In Four Steps.</h2>
            <ol className="lp2-step-list" data-lp2-reveal>
              {steps.map(({ title, text, get }, i) => (
                <li key={title} className="lp2-step" style={vars({ "--i": i })}>
                  <span className="lp2-step-dot" aria-hidden="true">{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <p className="lp2-step-get">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                    <span className="visually-hidden">You get: </span>{get}
                  </p>
                </li>
              ))}
            </ol>
            <div className="lp2-steps-cta" data-lp2-reveal>
              <ModalButton className="lp-btn lp2-pill">Start With a Free Call</ModalButton>
            </div>
          </div>
        </section>

        <section className="lp-section lp-section--grey lp-reviews">
          <div className="lp-container">
            <div className="lp-section-head"><h2 className="lp-section-title">What Our Clients Say</h2></div>
            <ReviewSlider count={reviews.length}>
              {reviews.map(({ name, image, text }, i) => (
                <div key={name} className="mc-slide lp-review" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${reviews.length}`}>
                  <div className="lp-review-head">
                    <Image src={landingImage(image)} alt="" width={64} height={64} />
                    <div className="lp-review-info"><strong>{name}</strong></div>
                  </div>
                  <div className="lp-review-body"><p>{text}</p></div>
                </div>
              ))}
            </ReviewSlider>
          </div>
        </section>

        <section className="lp2-faq" aria-labelledby="lp2-faq-title">
          <div className="lp-container lp2-faq-grid">
            <div className="lp2-faq-head" data-lp2-reveal>
              <h2 id="lp2-faq-title" className="lp2-big-title lp2-big-title--left"><span>Good Questions,</span> Straight Answers.</h2>
              <p className="lp2-faq-call">Still unsure? Call Us <a href={landingPhone.href}>{landingPhone.label}</a></p>
              <ModalButton className="lp-btn lp2-pill lp2-faq-cta">Ask Us on a Free Call</ModalButton>
            </div>
            <div className="lp2-faq-list" data-lp2-reveal>
              {faqs.map(({ question, answer }, i) => (
                // The shared name lets only one answer open at a time.
                <details key={question} name="lp2-faq" className="lp2-faq-item" open={i === 0}>
                  <summary><span>{question}</span><span className="lp2-faq-icon" aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-contact">
          <div className="lp-container lp-contact-grid">
            <div className="lp-contact-copy">
              <h2>Have an App Idea? <span>Let’s Talk.</span></h2>
              <a className="lp-contact-phone" href={landingPhone.href}><PhoneGlyph />{landingPhone.label}</a>
            </div>
            <div className="lp-form-card">
              <h2>Tell Us About Your App</h2>
              <AppIdeaForm />
            </div>
          </div>
        </section>
      </div>

      <LandingFooter />
    </MobileLandingShell>
  );
}
