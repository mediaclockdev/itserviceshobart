import EnquirySection from "./EnquirySection";

/** Free consultation form. The id must be unique, because Next.js can keep several pages in the DOM. */
export default function ConsultationEnquiry({ id }: { id: string }) {
  return (
    <EnquirySection
      id={id}
      title="Build Something That Actually Works"
      description="Free 30-minute consultation. We’ll look at your current setup. No pitch. No obligation."
      formTitle="Let’s Talk About Your Project."
      submitLabel="Send Enquiry ↗"
    />
  );
}
