import type { Metadata } from "next";
import SubServicePage from "@/components/service/SubServicePage";
import { loremSubServicePage } from "@/content/service-pages/lorem";
import { pageMetadata } from "@/lib/seo";

const path = "/domain-registration-hobart";
const content = loremSubServicePage("Domain Registration & Management");

export const metadata: Metadata = pageMetadata({ ...content.meta, path });

/** A sub-page of Business Email & Hosting. Lorem ipsum until real copy arrives. */
export default function Page() {
  return <SubServicePage content={content} parent="business-email-hosting" path={path} ids="domains" />;
}
