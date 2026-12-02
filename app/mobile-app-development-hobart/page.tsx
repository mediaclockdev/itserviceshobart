import type { Metadata } from "next";
import ServicePage from "@/components/service/ServicePage";
import JsonLd from "@/components/ui/JsonLd";
import { mobileAppDevelopment } from "@/content/service-pages/mobile-app-development";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

const path = "/mobile-app-development-hobart";

export const metadata: Metadata = pageMetadata({ ...mobileAppDevelopment.meta, path });

export default function MobileAppDevelopmentPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd(mobileAppDevelopment, path)} />
      <ServicePage content={mobileAppDevelopment} />
    </>
  );
}
