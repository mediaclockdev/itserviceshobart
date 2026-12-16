import type { Metadata } from "next";
import SubServicePage from "@/components/service/SubServicePage";
import { domainRegistration as content } from "@/content/service-pages/domain-registration";
import { pageMetadata } from "@/lib/seo";

const path = "/domain-registration-hobart";

export const metadata: Metadata = pageMetadata({ ...content.meta, path });

/** A sub-page of Business Email & Hosting. */
export default function Page() {
  return <SubServicePage content={content} parent="business-email-hosting" path={path} ids="domains" />;
}
