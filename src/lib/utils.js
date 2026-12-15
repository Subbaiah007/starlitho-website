import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { businessConfig } from "@/config/business";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount) {
  if (typeof amount !== "number" || Number.isNaN(amount)) {
    return "Request a Custom Quote";
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateShort(isoString) {
  if (!isoString) return "—";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export function formatDateTime(isoString) {
  if (!isoString) return "—";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export function generateEnquiryReference() {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  const timeFrag = String(Date.now()).slice(-2);
  return `SL-${year}-${rand}${timeFrag}`;
}

/**
 * Builds a structured enquiry message suitable for WhatsApp preview or copyable summary.
 */
export function buildWhatsAppMessage({
  items = [],
  referenceNumber = "",
  customerName = "",
  city = "",
  additionalRequirements = "",
}) {
  const lines = [
    `Hi ${businessConfig.officialName},`,
    "",
    "I would like to enquire about your printing & signage services.",
  ];

  if (referenceNumber) {
    lines.push(`Enquiry Reference: ${referenceNumber}`);
  }

  if (items.length === 1) {
    const item = items[0];
    lines.push("");
    lines.push(`Product: ${item.productName || item.name}`);
    lines.push(`Quantity: ${item.quantity || 1} ${item.unit || ""}`.trim());
    if (item.dimensions) {
      lines.push(`Dimensions: ${item.dimensions}`);
    }
    if (item.material) {
      lines.push(`Material Preference: ${item.material}`);
    }
    if (item.notes) {
      lines.push(`Requirements: ${item.notes}`);
    }
  } else if (items.length > 1) {
    lines.push("");
    lines.push(`Selected Products (${items.length}):`);
    items.forEach((item, index) => {
      const parts = [
        `${index + 1}. ${item.productName || item.name}`,
        `Qty: ${item.quantity || 1} ${item.unit || ""}`.trim(),
      ];
      if (item.dimensions) parts.push(`Size: ${item.dimensions}`);
      if (item.material) parts.push(`Material: ${item.material}`);
      lines.push(parts.join(" | "));
      if (item.notes) {
        lines.push(`   Notes: ${item.notes}`);
      }
    });
  }

  if (additionalRequirements) {
    lines.push("");
    lines.push(`Additional Requirements: ${additionalRequirements}`);
  }

  if (customerName || city) {
    lines.push("");
    const contactLine = [customerName, city].filter(Boolean).join(" — ");
    lines.push(`Contact: ${contactLine}`);
  }

  lines.push("");
  lines.push("Please provide a quotation.");
  lines.push("Thank you.");

  return lines.join("\n");
}
