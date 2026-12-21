import type { Metadata } from "next";
import SubServicePage from "@/components/service/SubServicePage";
import { socialMediaMarketing as content } from "@/content/service-pages/social-media-marketing";
import { pageMetadata } from "@/lib/seo";

const path = "/social-media-marketing-hobart";

export const metadata: Metadata = pageMetadata({ ...content.meta, path });

/** A sub-page of Digital Marketing. */
export default function SocialMediaMarketingPage() {
  return <SubServicePage content={content} parent="digital-marketing" path={path} ids="social" />;
}
