import type { Metadata } from "next";
import SubServicePage from "@/components/service/SubServicePage";
import { businessEmailSolutions as content } from "@/content/service-pages/business-email-solutions";
import { pageMetadata } from "@/lib/seo";

const path = "/business-email-solutions-hobart";

export const metadata: Metadata = pageMetadata({ ...content.meta, path });

/** A sub-page of Business Email & Hosting. */
export default function Page() {
  return <SubServicePage content={content} parent="business-email-hosting" path={path} ids="email" />;
}
