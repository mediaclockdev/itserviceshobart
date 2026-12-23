import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SiteChrome from "@/components/layout/SiteChrome";
import EnquiryPopup from "@/components/forms/EnquiryPopup";
import JsonLd from "@/components/ui/JsonLd";
import { site } from "@/content/site";
import { businessJsonLd } from "@/lib/seo";
import "./globals.css";

const GTM_ID = "GTM-N2X9BCSH";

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
      <head>
        {/* Google Tag Manager: Google's standard snippet, as high in <head> as possible, so it shows in view-source. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        {/* Google Tag Manager (noscript), straight after <body> opens. */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <JsonLd data={businessJsonLd} />
        <SiteChrome><Header /></SiteChrome>
        <main className="flex-1">{children}</main>
        <SiteChrome>
          <Footer />
          <EnquiryPopup />
        </SiteChrome>
      </body>
    </html>
  );
}
