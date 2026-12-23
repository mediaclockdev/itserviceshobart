import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import Image from "next/image";
import LandingForm from "@/components/landing/LandingForm";
import { LandingFooter, PhoneGlyph } from "@/components/landing/LandingShared";
import PortfolioScroll from "@/components/landing/PortfolioScroll";
import ReviewTrack from "@/components/landing/ReviewTrack";
import SolutionTabs from "@/components/landing/SolutionTabs";
import { limits } from "@/lib/enquiry/config";
import { landingImage, landingPhone } from "@/lib/landing";
import { pageMetadata } from "@/lib/seo";
import { faqs, processSteps, projects, reviews, solutions } from "./content";
import "./website-landing.css";

const path = "/website-development-tasmania";
const googleLogo = landingImage("google-logo-history-png-2603.png");

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

export const metadata: Metadata = pageMetadata({
  title: "IT Services Hobart | IT Solutions That Move Business Forward",
  description: "IT Services Hobart designs and builds digital products, websites, apps and technology solutions for ambitious businesses.",
  path,
});

function HeroButtons({ className }: { className: string }) {
  return (
    <div className={className}>
      <a className="wl-btn" href="#contact">Let’s Talk ↗</a>
      <a className="wl-btn wl-white" href="#work">Explore Our Work</a>
    </div>
  );
}

export default function WebsiteLandingPage() {
  return (
    <div className={`website-landing ${dmSans.variable}`}>
      <header className="wl-topbar">
        <a className="lp-logo" href="#" aria-label="Scroll to top">
          <Image src={landingImage("logoit.png")} alt="IT Services Hobart" width={261} height={36} preload />
        </a>
        <div className="wl-top-actions">
          {/* Shows one number but dials another, as on the PHP page. */}
          <a className="lp-header-phone lp-header-phone--landline" href="tel:0410576590" aria-label="Call 0410 576 590">
            <PhoneGlyph />
            <span>{landingPhone.label}</span>
          </a>
          <a className="wl-btn" href="#contact">Free Consultation ↗</a>
        </div>
      </header>

      <section className="wl-hero">
        <div className="wl-hero-inner">
          <div className="wl-hero-copy">
            <h1>Website<span> Development </span><br />That Drives Enquiries</h1>
            <p>
              People don’t just visit websites. They look for businesses they can trust. Your website should make that
              connection from the very first click. That’s what we do.
            </p>
            <HeroButtons className="wl-hero-buttons" />
          </div>
          <div className="wl-hero-media">
            <div className="wl-hero-photo">
              <Image src={landingImage("banner2.png")} alt="Website shown on a desktop monitor, tablet and phone" width={1280} height={980} preload />
            </div>
          </div>
          <HeroButtons className="wl-hero-buttons-mobile" />
        </div>
      </section>

      <PortfolioScroll
        header={
          <div className="wl-portfolio-header">
            <h2>Our Work<span style={{ color: "var(--orange)" }}>.</span></h2>
            <a className="wl-outline" href="#contact">Tell Us Your Vision <span className="wl-round-arrow">↗</span></a>
          </div>
        }
      >
        {projects.map(({ image, category, title, line }, i) => (
          <article key={title} className="wl-project-card">
            <div className="wl-project-shot">
              <Image src={landingImage(image)} alt={`${title} website project preview`} width={1200} height={1040} />
            </div>
            <div className="wl-project-info">
              <div>
                <p>{category}</p>
                <h3>{title}</h3>
                <p>{line}</p>
              </div>
              <span className="wl-project-count">0{i + 1} / 0{projects.length}</span>
            </div>
          </article>
        ))}
      </PortfolioScroll>

      <section className="wl-work-banner" id="process">
        <div className="wl-work-content">
          <h2>From first chat to launch,<br />a clear and simple process</h2>
          <div className="wl-work-cards">
            {processSteps.map(({ title, text }, i) => (
              <div key={title} className="wl-work-card"><b>0{i + 1} · {title}</b><span>{text}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="wl-google-reviews-section" aria-label="Client Google reviews">
        <div className="wl-google-reviews-header">
          <h2>EXCELLENT</h2>
          <div className="wl-google-rating-stars" role="img" aria-label="5 out of 5 stars">★★★★★</div>
          <Image className="wl-google-reviews-logo" src={googleLogo} alt="Google" width={220} height={220} />
        </div>
        <ReviewTrack>
          {reviews.map(({ name, initials, tone, text }) => (
            <article key={name} className="wl-google-review-card">
              <div className="wl-google-review-author">
                <span className={`wl-google-review-avatar ${tone}`} aria-hidden="true">{initials}</span>
                <div className="wl-google-review-name">
                  <strong>{name}</strong>
                  <small>Google Review</small>
                </div>
                <Image className="wl-google-small-icon" src={googleLogo} alt="Google" width={44} height={44} />
              </div>
              <div className="wl-google-review-stars" role="img" aria-label="5 out of 5 stars">★★★★★ <span>✓</span></div>
              <p>“{text}”</p>
            </article>
          ))}
        </ReviewTrack>
      </section>

      <section className="wl-solutions" id="solutions">
        <div className="wl-section-title"><h2>Websites built around <br />your business goals.</h2></div>
        <SolutionTabs solutions={solutions} />
      </section>

      <section className="wl-section wl-consult" id="contact">
        <div className="wl-consult-grid">
          <div className="wl-consult-info">
            <h2>Book your free discovery call</h2>
            <a className="lp-contact-phone" href={landingPhone.href}><PhoneGlyph />{landingPhone.label}</a>
          </div>
          <div className="wl-contact-form">
            <h3>Let’s Create a Website That Works for You.</h3>
            <LandingForm page={path} purpose="Website Development" submitClassName="wl-btn" submitLabel="Let’s Get Started ↗">
              <input type="text" name="name" required maxLength={limits.name} autoComplete="name" aria-label="Your name" placeholder="Your name" />
              <input type="email" name="email" required maxLength={limits.email} autoComplete="email" aria-label="Email address" placeholder="Email address" />
              <input type="tel" name="phone" autoComplete="tel-national" aria-label="Phone number" placeholder="Phone number" />
              <textarea name="project" required minLength={10} maxLength={limits.project} aria-label="What can we help you with?" placeholder="What can we help you with?" />
            </LandingForm>
          </div>
        </div>
      </section>

      <section className="wl-section" style={{ background: "#fff" }}>
        <div className="wl-faq-grid">
          <div className="wl-faq-intro">
            <h2>Discover our complete IT services & solutions.</h2>
            <a className="wl-btn" href="#contact">Ask us a question ↗</a>
          </div>
          <div className="wl-faq">
            {faqs.map(({ question, answer }, i) => (
              // The shared name lets only one answer open at a time.
              <details key={question} name="website-landing-faq" open={i === 0}>
                <summary>{question}</summary>
                {answer}
              </details>
            ))}
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
