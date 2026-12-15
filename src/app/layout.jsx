import "./globals.css";
import { siteConfig } from "@/config/site";
import { businessConfig } from "@/config/business";
import { QuoteProvider } from "@/context/QuoteContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { LeadAnalytics } from "@/components/analytics/LeadAnalytics";

const siteBaseUrl = businessConfig.deployment.productionDomain || "https://www.starlitho.in";

export const metadata = {
  metadataBase: new URL(siteBaseUrl),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: [
    "Star Litho Digital Printing",
    "LED sign board Chennai",
    "3D acrylic sign board Chennai",
    "ACP glow sign board Chennai",
    "backlit flex sign board Maduravoyal",
    "vinyl sticker printing Chennai",
    "offset printing Sivakasi",
    "roll-up standees Chennai",
    "commercial posters and danglers Tamil Nadu",
    "ACP cladding Chennai",
  ],
  alternates: {
    canonical: "./",
  },
  verification: businessConfig.deployment.googleSiteVerification
    ? { google: businessConfig.deployment.googleSiteVerification }
    : undefined,
  openGraph: {
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    type: "website",
    locale: "en_IN",
    siteName: businessConfig.officialName,
    images: [
      {
        url: "/images/studio/hero-printing-studio.jpg",
        width: 1200,
        height: 750,
        alt: "Star Litho Digital Printing — Commercial Signage & Printing in Chennai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: ["/images/studio/hero-printing-studio.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#faf8f3] text-[#111318]">
        <LeadAnalytics />
        <QuoteProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <MobileStickyBar />
        </QuoteProvider>
      </body>
    </html>
  );
}
