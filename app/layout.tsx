import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EnquiryPopup from "@/components/forms/EnquiryPopup";
import JsonLd from "@/components/ui/JsonLd";
import { site } from "@/content/site";
import { businessJsonLd } from "@/lib/seo";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url), // makes canonical and social URLs absolute
  title: site.title,
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd data={businessJsonLd} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <EnquiryPopup />
      </body>
    </html>
  );
}
