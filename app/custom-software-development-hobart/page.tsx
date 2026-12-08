import type { Metadata } from "next";
import ServicePage from "@/components/service/ServicePage";
import { loremServicePage } from "@/content/service-pages/lorem";
import { pageMetadata } from "@/lib/seo";

const content = loremServicePage("software-development", "Custom Software Development", "software");

export const metadata: Metadata = pageMetadata({ ...content.meta, path: "/custom-software-development-hobart" });

export default function Page() {
  return <ServicePage content={content} />;
}
