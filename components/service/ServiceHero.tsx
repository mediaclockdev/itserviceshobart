import EnquiryForm from "@/components/forms/EnquiryForm";
import { ButtonLink } from "@/components/ui/Button";
import { RevealWords } from "@/components/ui/Reveal";
import type { ServicePageContent } from "@/content/service-pages/types";
import type { Service } from "@/content/services";
import { cn } from "@/lib/cn";

type ServiceHeroProps = ServicePageContent["hero"] & {
  service: Service;
  offeringsId: string;
  /** Heading, if not the service's title. */
  title?: string;
  /** Starts the form's id. Must differ between pages, as Next.js can keep several in the DOM. */
  idPrefix?: string;
  /** False when the next section doesn't curve up over the hero, so the hero needs no room for it. */
  overlapped?: boolean;
  /** Service preselected in the form, if not the service's title. Must be one of `purposeOptions`. */
  purpose?: string;
  /** Aligns the intro's eyebrow with the form heading instead of centring it on the form. */
  alignTop?: boolean;
};

/** Starts behind the header and runs under the next section's curved corners. The enquiry form sits beside the intro, or below it on smaller screens. */
export default function ServiceHero({
  service,
  offeringsId,
  title = service.title,
  purpose = service.title,
  idPrefix = service.id,
  overlapped = true,
  alignTop = false,
  eyebrow,
  tagline,
  description,
  trustNote,
  form,
}: ServiceHeroProps) {
  const quoteId = `${idPrefix}-quote`;

  return (
    <section
      className={cn(
        "relative -mt-header overflow-hidden bg-charcoal pt-header text-white",
        overlapped && "pb-(--section-radius)",
      )}
    >
      {/* Little top padding, as the header already sits above. The bottom matches every other section's,
          measured to where the next section's curve starts (it overlaps the section's own bottom padding). */}
      <div className={cn("shell-content relative grid gap-10 pt-4 pb-section md:pt-8 lg:grid-cols-[6fr_5fr] lg:gap-16 lg:pt-6", alignTop ? "items-start" : "items-center")}>
        {/* With alignTop, the form card's own padding (sm:p-8) is matched so the eyebrow lines up with the form heading. */}
        <div className={cn(alignTop && "lg:pt-8")}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="heading-hero text-balance">
            <RevealWords text={title} />
          </h1>
          <p className="lead mt-5">
            <RevealWords text={tagline} />
          </p>
          {description && (
            <p className={cn("body-text mt-4 max-w-xl text-fog", alignTop && "text-[20px]!")}>{description}</p>
          )}

          <div className={cn("flex flex-col gap-x-6 gap-y-3", alignTop ? "mt-10 items-start gap-y-5 md:mt-12" : "mt-7 sm:flex-row sm:flex-wrap sm:items-center md:mt-8")}>
            {/* From lg, the form is already beside the intro. */}
            <ButtonLink href={`#${quoteId}`} className="lg:hidden">
              {form.title.toUpperCase()}
            </ButtonLink>
            <ButtonLink href={`#${offeringsId}`} variant="ghost">
              EXPLORE SERVICES
            </ButtonLink>
            {trustNote && (
              <p className={cn("font-semibold", !alignTop && "max-sm:mt-2 max-sm:text-center")}>
                {trustNote}
              </p>
            )}
          </div>
        </div>

        <div
          id={quoteId}
          className="scroll-mt-4 rounded-feature bg-white p-5 text-ink shadow-feature sm:p-8"
        >
          <h2 className="heading-card">{form.title}</h2>
          <p className="body-text mt-2 mb-5 text-slate md:mb-6">
            {form.description}
          </p>
          <EnquiryForm
            compact
            submitLabel={form.submitLabel}
            defaultPurpose={purpose}
          />
        </div>
      </div>
    </section>
  );
}
