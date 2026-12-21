import type { Metadata } from "next";
import SubServicePage from "@/components/service/SubServicePage";
import { seoServices as content } from "@/content/service-pages/seo-services";
import { pageMetadata } from "@/lib/seo";

const path = "/seo-services-hobart";

export const metadata: Metadata = pageMetadata({ ...content.meta, path });

/** A sub-page of Digital Marketing. */
export default function SeoServicesPage() {
  return <SubServicePage content={content} parent="digital-marketing" path={path} ids="seo" />;
}
