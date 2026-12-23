import { site } from "@/content/site";
import { landingPhone } from "@/lib/landing";

export function PhoneGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.8 2z" />
    </svg>
  );
}

export function LandingFooter() {
  return (
    <footer className="lp-footer">
      <div className="lp-container lp-footer-inner">
        <p>
          © 2026 {site.name}
          <span className="lp-footer-dot">·</span>ABN 28 626 982 929
          <span className="lp-footer-dot lp-footer-dot--break">·</span>
        </p>
        <p>
          <a href={landingPhone.href}>{landingPhone.label}</a>
          <span className="lp-footer-dot">·</span>
          <a href={site.email.href}>{site.email.label}</a>
        </p>
      </div>
    </footer>
  );
}
