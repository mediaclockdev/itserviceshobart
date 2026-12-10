import type { Metadata } from "next";
import SubServicePage from "@/components/service/SubServicePage";
import { performanceMarketing as content } from "@/content/service-pages/performance-marketing";
import { pageMetadata } from "@/lib/seo";

const path = "/performance-marketing-hobart";

export const metadata: Metadata = pageMetadata({ ...content.meta, path });

/** A sub-page of Digital Marketing. */
export default function PerformanceMarketingPage() {
  return <SubServicePage content={content} parent="digital-marketing" path={path} ids="ppc" />;
}
