import type { Metadata } from "next";
import ServicePage from "@/components/service/ServicePage";
import { loremServicePage } from "@/content/service-pages/lorem";
import { pageMetadata } from "@/lib/seo";

const content = loremServicePage("web-development", "UI/UX Design", "uiux");

export const metadata: Metadata = pageMetadata({ ...content.meta, path: "/ui-ux-design-hobart" });

export default function Page() {
  return <ServicePage content={content} />;
}
