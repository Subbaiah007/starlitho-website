/**
 * Versioned Browser Local Storage Adapter
 *
 * Safe across SSR, handles missing keys, invalid JSON, and storage errors.
 */

const STORAGE_SCHEMA_VERSION = 1;

export const STORAGE_KEYS = {
  QUOTE_CART: "starlitho_v1_quote_cart",
  SUBMITTED_ENQUIRIES: "starlitho_v1_submitted_enquiries",
};

export function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readStorage(key, fallbackValue) {
  if (!isBrowser()) return fallbackValue;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallbackValue;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      parsed.version === STORAGE_SCHEMA_VERSION &&
      "data" in parsed
    ) {
      return parsed.data;
    }
    return fallbackValue;
  } catch {
    return fallbackValue;
  }
}

export function writeStorage(key, data) {
  if (!isBrowser()) return false;
  try {
    const payload = JSON.stringify({
      version: STORAGE_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      data,
    });
    window.localStorage.setItem(key, payload);
    return true;
  } catch {
    return false;
  }
}
