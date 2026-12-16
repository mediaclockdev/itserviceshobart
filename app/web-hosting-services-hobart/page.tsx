import type { Metadata } from "next";
import SubServicePage from "@/components/service/SubServicePage";
import { webHostingServices as content } from "@/content/service-pages/web-hosting-services";
import { pageMetadata } from "@/lib/seo";

const path = "/web-hosting-services-hobart";

export const metadata: Metadata = pageMetadata({ ...content.meta, path });

/** A sub-page of Business Email & Hosting. */
export default function Page() {
  return <SubServicePage content={content} parent="business-email-hosting" path={path} ids="hosting" />;
}
