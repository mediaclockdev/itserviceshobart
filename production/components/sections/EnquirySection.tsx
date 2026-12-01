import EnquiryForm from "@/components/forms/EnquiryForm";
import { PhoneIcon } from "@/components/ui/icons";
import { RevealWords, ScrollWords } from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { site } from "@/content/site";

type EnquirySectionProps = {
  /** Must be unique across pages, because Next.js can keep several pages in the DOM. */
  id: string;
  title: string;
  description: string;
  formTitle: string;
  submitLabel: string;
  defaultPurpose?: string;
};

/** Enquiry form with intro copy. Follows a dark section. */
export default function EnquirySection({
  id,
  title,
  description,
  formTitle,
  submitLabel,
  defaultPurpose,
}: EnquirySectionProps) {
  return (
    <Section id={id} curveFrom="dark">
      <div className="shell-content grid items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <div>
          <h2 className="heading-xl text-balance"><RevealWords text={title} /></h2>
          <p className="lead mt-5 max-w-lg text-pretty"><ScrollWords text={description} /></p>
          <a href={site.phone.href} className="tap-link mt-4 gap-2.5 font-extrabold hover:text-orange-strong">
            <PhoneIcon className="size-5 text-orange" />
            {site.phone.label}
          </a>
        </div>

        <div className="rounded-feature border border-line bg-white p-5 shadow-feature sm:p-10">
          <h3 className="heading-card mb-6">{formTitle}</h3>
          <EnquiryForm compact submitLabel={submitLabel} defaultPurpose={defaultPurpose} />
        </div>
      </div>
    </Section>
  );
}
