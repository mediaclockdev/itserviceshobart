import type { Metadata } from "next";
import ServicePage from "@/components/service/ServicePage";
import { mobileAppDevelopment } from "@/content/service-pages/mobile-app-development";
import { getService } from "@/content/services";

export const metadata: Metadata = {
  ...mobileAppDevelopment.meta,
  alternates: { canonical: getService(mobileAppDevelopment.id).href },
};

export default function MobileAppDevelopmentPage() {
  return <ServicePage content={mobileAppDevelopment} />;
}
