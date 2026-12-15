import { businessConfig } from "@/config/business";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/services/storageService";
import { generateEnquiryReference } from "@/lib/utils";
import {
  getLeadAttribution,
  formatAttributionSummary,
  trackLeadEvent,
} from "@/lib/analytics";

/**
 * Formats an enquiry payload with UTM/referrer attribution into a structured row object
 * and submits it to the configured Google Apps Script Web App URL.
 */
export async function submitEnquiry(payload) {
  const referenceId = generateEnquiryReference();
  const createdAt = new Date().toISOString();
  const items = Array.isArray(payload.items) ? payload.items : [];
  const attribution = getLeadAttribution();
  const attributionSummary = formatAttributionSummary(attribution);

  const productsSummary = items
    .map((item) => {
      const details = [`Qty: ${item.quantity || 1} ${item.unit || ""}`.trim()];
      if (item.dimensions) details.push(`Size: ${item.dimensions}`);
      if (item.material) details.push(`Material: ${item.material}`);
      if (item.notes) details.push(`Note: ${item.notes}`);
      return `${item.productName} (${details.join(", ")})`;
    })
    .join(" | ");

  const record = {
    referenceId,
    createdAt,
    customerName: payload.customerName?.trim() || "Guest Customer",
    companyName: payload.companyName?.trim() || "",
    mobile: payload.mobile?.trim() || "",
    email: payload.email?.trim() || "",
    city: payload.city?.trim() || "",
    preferredContact: payload.preferredContact || "Phone Call",
    enquiryType: payload.enquiryType || "Product Enquiry",
    source: payload.source || "Website Enquiry",
    attributionSummary,
    artworkStatus: payload.artworkStatus || "Not specified",
    targetDate: payload.targetDate || "",
    items,
    productsSummary,
    additionalNotes: payload.additionalNotes?.trim() || "",
    status: "New",
  };

  trackLeadEvent("generate_lead", {
    enquiry_type: record.enquiryType,
    lead_source: record.source,
    item_count: items.length,
    utm_source: attribution.utmSource || "(none)",
    utm_campaign: attribution.utmCampaign || "(none)",
  });

  const existing = readStorage(STORAGE_KEYS.SUBMITTED_ENQUIRIES, []);
  const nextLocal = Array.isArray(existing) ? [record, ...existing].slice(0, 20) : [record];
  writeStorage(STORAGE_KEYS.SUBMITTED_ENQUIRIES, nextLocal);

  const webhookUrl = businessConfig.googleSheets?.webhookUrl?.trim();
  if (!webhookUrl) {
    return {
      deliveryMode: "recorded",
      record,
    };
  }

  try {
    await fetch(webhookUrl, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(record),
    });

    return {
      deliveryMode: "google-sheets",
      record,
    };
  } catch {
    return {
      deliveryMode: "recorded",
      record,
    };
  }
}
