import Image from "next/image";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { ButtonLink } from "@/components/ui/Button";
import { RevealWords } from "@/components/ui/Reveal";
import type { ServicePageContent } from "@/content/service-pages/types";
import type { Service } from "@/content/services";

type ServiceHeroProps = ServicePageContent["hero"] & { service: Service; offeringsId: string };

/** Starts behind the header and runs under the next section's curved corners. The enquiry form sits beside the intro, or below it on smaller screens. */
export default function ServiceHero({
  service,
  offeringsId,
  eyebrow,
  tagline,
  description,
  trustNote,
  form,
}: ServiceHeroProps) {
  const quoteId = `${service.id}-quote`;

  return (
    <section className="relative -mt-header overflow-hidden bg-charcoal pt-header pb-(--section-radius) text-white">
      <Image
        src={service.image.src}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover opacity-45"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-charcoal via-charcoal/85 to-charcoal/75 lg:to-charcoal/40" />

      {/* Little top padding, as the header already sits above. The bottom matches every other section's,
          measured to where the next section's curve starts (it overlaps the section's own bottom padding). */}
      <div className="shell-content relative grid items-center gap-10 pt-4 pb-section md:pt-8 lg:grid-cols-[6fr_5fr] lg:gap-16 lg:pt-6">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="heading-hero text-balance"><RevealWords text={service.title} /></h1>
          <p className="lead mt-5"><RevealWords text={tagline} /></p>
          <p className="body-text mt-4 max-w-xl text-fog">{description}</p>

          <div className="mt-7 flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center md:mt-8">
            {/* From lg, the form is already beside the intro. */}
            <ButtonLink href={`#${quoteId}`} className="lg:hidden">{form.title.toUpperCase()}</ButtonLink>
            <ButtonLink href={`#${offeringsId}`} variant="ghost">EXPLORE SERVICES</ButtonLink>
            {trustNote && <p className="font-semibold max-sm:mt-2 max-sm:text-center">{trustNote}</p>}
          </div>
        </div>

        <div id={quoteId} className="scroll-mt-4 rounded-feature bg-white p-5 text-ink shadow-feature sm:p-8">
          <h2 className="heading-card">{form.title}</h2>
          <p className="body-text mt-2 mb-5 text-slate md:mb-6">{form.description}</p>
          <EnquiryForm compact submitLabel={form.submitLabel} defaultPurpose={service.title} />
        </div>
      </div>
    </section>
  );
}
