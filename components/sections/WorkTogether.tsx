import { ButtonLink } from "@/components/ui/Button";
import { RevealWords, ScrollWords } from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { site } from "@/content/site";
import ClientLogos from "./ClientLogos";

/** Closing call to action. The id must be unique, because Next.js can keep several pages in the DOM. */
type WorkTogetherProps = {
  id: string;
  /** Replaces the default copy, such as on a page with its own call to action. */
  title?: string;
  description?: string;
  action?: { label: string; href: string };
  /** Shows the client logo strip. Only the Home page uses it. */
  showClientLogos?: boolean;
};

export default function WorkTogether({ id, title, description, action, showClientLogos = false }: WorkTogetherProps) {
  return (
    <Section id={id} tone="dark">
      <div className="shell-content grid gap-8 md:grid-cols-2 md:gap-16">
        <h2 className="heading-xl text-balance">
          {title ? (
            <RevealWords text={title} />
          ) : (
            <>
              <RevealWords text="Let’s work" /> <span className="md:block"><RevealWords text="together" /></span>
            </>
          )}
        </h2>
        <div>
          <p className="lead">
            <ScrollWords text={description ?? "Your idea. Our expertise. Built for Hobart. Have an idea in mind? Talk to our Hobart team today."} />
          </p>
          <ButtonLink href={action?.href ?? `${site.email.href}?subject=Project%20Enquiry`} variant="ghost" className="mt-8">
            {action?.label.toUpperCase() ?? "TALK TO OUR HOBART TEAM"}
          </ButtonLink>
          <div className="mt-4 flex flex-wrap gap-x-8 text-lg font-semibold text-fog md:text-xl">
            <a href={site.phone.href} className="tap-link hover:text-orange">{site.phone.label}</a>
            <a href={site.email.href} className="tap-link hover:text-orange">{site.email.label}</a>
          </div>
        </div>
      </div>
      {showClientLogos && <ClientLogos />}
    </Section>
  );
}
