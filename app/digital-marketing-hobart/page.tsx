import type { Metadata } from "next";
import ServicePage from "@/components/service/ServicePage";
import JsonLd from "@/components/ui/JsonLd";
import { digitalMarketing } from "@/content/service-pages/digital-marketing";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

const path = "/digital-marketing-hobart";

export const metadata: Metadata = pageMetadata({ ...digitalMarketing.meta, path });

export default function DigitalMarketingPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd(digitalMarketing, path)} />
      <ServicePage content={digitalMarketing} />
    </>
  );
}
