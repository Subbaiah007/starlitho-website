"use client";

import { useEffect } from "react";
import Script from "next/script";
import { businessConfig } from "@/config/business";
import { captureLeadAttribution } from "@/lib/analytics";

export function LeadAnalytics() {
  const gaId = businessConfig.deployment?.gaMeasurementId;

  useEffect(() => {
    captureLeadAttribution();
  }, []);

  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
      </Script>
    </>
  );
}
