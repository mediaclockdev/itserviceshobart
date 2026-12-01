import { ButtonLink } from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { site } from "@/content/site";
import ClientLogos from "./ClientLogos";

/** Closing call to action. The id must be unique, because Next.js can keep several pages in the DOM. */
export default function WorkTogether({ id }: { id: string }) {
  return (
    <Section id={id} tone="dark">
      <div className="shell-content grid gap-8 md:grid-cols-2 md:gap-16">
        <h2 className="heading-xl">
          Let’s work <span className="block font-normal">together</span>
        </h2>
        <div>
          <p className="lead text-fog">
            Your idea. Our expertise. Built for Hobart. Have an idea in mind? Talk to our Hobart team today.
          </p>
          <ButtonLink href={`${site.email.href}?subject=Project%20Enquiry`} variant="ghost" className="mt-8">
            TALK TO OUR HOBART TEAM
          </ButtonLink>
          <div className="mt-3 flex flex-wrap gap-x-7 text-sm text-fog">
            <a href={site.phone.href} className="tap-link hover:text-orange">{site.phone.label}</a>
            <a href={site.email.href} className="tap-link hover:text-orange">{site.email.label}</a>
          </div>
        </div>
      </div>
      <ClientLogos />
    </Section>
  );
}
