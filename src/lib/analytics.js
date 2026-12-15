"use client";

const ATTRIBUTION_KEY = "starlitho_v1_attribution";

export function captureLeadAttribution() {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source") || "";
    const utmMedium = params.get("utm_medium") || "";
    const utmCampaign = params.get("utm_campaign") || "";
    const utmTerm = params.get("utm_term") || "";

    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    const existing = existingRaw ? JSON.parse(existingRaw) : null;

    if (!existing || utmSource || utmCampaign) {
      const data = {
        utmSource: utmSource || existing?.utmSource || "",
        utmMedium: utmMedium || existing?.utmMedium || "",
        utmCampaign: utmCampaign || existing?.utmCampaign || "",
        utmTerm: utmTerm || existing?.utmTerm || "",
        landingPage: existing?.landingPage || window.location.pathname,
        referrer: existing?.referrer || document.referrer || "Direct",
      };
      window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(data));
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

export function getLeadAttribution() {
  if (typeof window === "undefined") {
    return {
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      utmTerm: "",
      landingPage: "",
      referrer: "",
    };
  }
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Ignore
  }
  return {
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    utmTerm: "",
    landingPage: window.location.pathname,
    referrer: document.referrer || "Direct",
  };
}

export function formatAttributionSummary(attr) {
  if (!attr) return "Direct";
  const parts = [];
  if (attr.utmSource) parts.push(`utm_source=${attr.utmSource}`);
  if (attr.utmMedium) parts.push(`utm_medium=${attr.utmMedium}`);
  if (attr.utmCampaign) parts.push(`utm_campaign=${attr.utmCampaign}`);
  if (attr.landingPage) parts.push(`landing=${attr.landingPage}`);
  if (attr.referrer && attr.referrer !== "Direct") parts.push(`ref=${attr.referrer}`);
  return parts.length > 0 ? parts.join(" | ") : "Direct";
}

export function trackLeadEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
  } catch {
    // No-op when analytics is unavailable
  }
}
