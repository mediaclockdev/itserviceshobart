import type { Metadata } from "next";
import SubServicePage from "@/components/service/SubServicePage";
import { loremSubServicePage } from "@/content/service-pages/lorem";
import { pageMetadata } from "@/lib/seo";

const path = "/business-email-solutions-hobart";
const content = loremSubServicePage("Business Email Solutions");

export const metadata: Metadata = pageMetadata({ ...content.meta, path });

/** A sub-page of Business Email & Hosting. Lorem ipsum until real copy arrives. */
export default function Page() {
  return <SubServicePage content={content} parent="business-email-hosting" path={path} ids="email" />;
}
