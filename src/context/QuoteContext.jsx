"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/services/storageService";
import { trackLeadEvent } from "@/lib/analytics";

const QuoteContext = createContext(null);

export function QuoteProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const stored = readStorage(STORAGE_KEYS.QUOTE_CART, []);
    if (Array.isArray(stored)) {
      setItems(stored);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(STORAGE_KEYS.QUOTE_CART, items);
  }, [items, hydrated]);

  const showFeedback = useCallback((message) => {
    setFeedback({ id: Date.now(), message });
  }, []);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 3200);
    return () => clearTimeout(timer);
  }, [feedback]);

  const addItem = useCallback(
    (product, custom = {}) => {
      if (!product) return;
      setItems((prev) => {
        const existingIndex = prev.findIndex((entry) => entry.productId === product.id);
        if (existingIndex !== -1) {
          const updated = [...prev];
          const current = updated[existingIndex];
          updated[existingIndex] = {
            ...current,
            quantity: Math.max(1, Number(current.quantity || 1) + Number(custom.quantity || 1)),
            dimensions: custom.dimensions || current.dimensions,
            material: custom.material || current.material,
            notes: custom.notes || current.notes,
          };
          showFeedback(`Updated "${product.name}" in Quote List`);
          return updated;
        }

        const nextEntry = {
          productId: product.id,
          slug: product.slug,
          productName: product.name,
          categoryId: product.categoryId,
          image: product.images?.[0] || "/images/products/3d-acrylic-reverse-led-sign-board.jpg",
          quantity: Math.max(1, Number(custom.quantity || 1)),
          unit: custom.unit || product.defaultDimensionUnit || (product.requiresDimensions ? "ft" : "pieces"),
          requiresDimensions: Boolean(product.requiresDimensions),
          width: custom.width || "",
          height: custom.height || "",
          dimensions: custom.dimensions || "",
          material: custom.material || product.availableMaterials?.[0] || "",
          notes: custom.notes || "",
          minOrderQty: product.minOrderQty || "",
        };
        showFeedback(`Added "${product.name}" to Quote List`);
        trackLeadEvent("add_to_quote_list", {
          item_id: product.slug,
          item_name: product.name,
        });
        return [...prev, nextEntry];
      });
    },
    [showFeedback]
  );

  const updateItem = useCallback((productId, patch) => {
    setItems((prev) =>
      prev.map((entry) => {
        if (entry.productId !== productId) return entry;
        const merged = { ...entry, ...patch };
        if ("width" in patch || "height" in patch || "unit" in patch) {
          const w = merged.width?.toString().trim();
          const h = merged.height?.toString().trim();
          if (w && h) {
            merged.dimensions = `${w} x ${h} ${merged.unit || "ft"}`;
          }
        }
        return merged;
      })
    );
  }, []);

  const removeItem = useCallback(
    (productId) => {
      setItems((prev) => prev.filter((entry) => entry.productId !== productId));
      showFeedback("Removed item from Quote List");
    },
    [showFeedback]
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const isInCart = useCallback(
    (productId) => items.some((entry) => entry.productId === productId),
    [items]
  );

  return (
    <QuoteContext.Provider
      value={{
        items,
        itemCount: items.length,
        hydrated,
        feedback,
        addItem,
        updateItem,
        removeItem,
        clearCart,
        isInCart,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuoteCart() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuoteCart must be used within a QuoteProvider");
  }
  return ctx;
}
