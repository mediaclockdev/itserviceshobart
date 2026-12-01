import Image from "next/image";
import Link from "next/link";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { ButtonLink } from "@/components/ui/Button";
import { RevealWords } from "@/components/ui/Reveal";
import type { ServicePageContent } from "@/content/service-pages/types";
import type { Service } from "@/content/services";

const crumbLink = "tap-link underline underline-offset-4 hover:text-orange";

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

      <div className="shell-content section relative grid items-center gap-10 max-md:pt-4 lg:grid-cols-[6fr_5fr] lg:gap-16">
        <div>
          <nav aria-label="Breadcrumb">
            {/* Each dot belongs to the item after it, so a line never ends with one. */}
            <ol className="flex flex-wrap items-center gap-x-2 text-base text-fog md:text-lg *:not-first:before:mr-2 *:not-first:before:content-['•'/'']">
              <li><Link href="/" className={crumbLink}>Home</Link></li>
              <li><Link href="/#services" className={crumbLink}>Services</Link></li>
              <li aria-current="page" className="text-white">{service.title}</li>
            </ol>
          </nav>

          <p className="eyebrow mt-4 lg:mt-7">{eyebrow}</p>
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
