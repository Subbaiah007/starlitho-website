"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Trash2, ArrowRight, ClipboardList, Plus, Minus } from "lucide-react";
import { useQuoteCart } from "@/context/QuoteContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { WhatsAppPreviewButton } from "@/components/contact/WhatsAppPreviewModal";

export function QuoteCartDrawer({ open, onClose }) {
  const { items, removeItem, updateItem, clearCart } = useQuoteCart();
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!open) {
      setConfirmClear(false);
      return;
    }
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141923]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Multi-product quotation list"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-l border-[#e2ddd4] bg-[#faf8f4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e2ddd4] bg-white px-5 py-4">
          <div>
            <h2 className="font-heading text-lg font-bold text-[#141923]">
              Quotation List ({items.length})
            </h2>
            <p className="text-xs text-[#4a5260]">
              Combine multiple printing or signage items in one enquiry
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quotation list"
            className="rounded-md p-2 text-[#4a5260] hover:bg-[#f1ede5] hover:text-[#141923]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center rounded-lg border border-dashed border-[#d5cfc4] bg-white p-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f1ede5] text-[#0f3d66]">
                <ClipboardList className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-heading text-base font-bold text-[#141923]">
                Your quote list is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#4a5260]">
                Browse our verified signage and printing services and click &ldquo;Add to Quote List&rdquo; to request a combined quotation.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/products/" onClick={onClose}>
                  <Button>Browse Catalogue</Button>
                </Link>
                <Link href="/quote/" onClick={onClose}>
                  <Button variant="outline">Custom Quote Form</Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="rounded-lg border border-[#e2ddd4] bg-white p-4 shadow-2xs"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="h-16 w-20 shrink-0 rounded-md border border-[#e2ddd4] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}/`}
                          onClick={onClose}
                          className="font-heading text-sm font-bold text-[#141923] hover:text-[#0f3d66]"
                        >
                          {item.productName}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId)}
                          aria-label={`Remove ${item.productName}`}
                          className="rounded p-1 text-[#6c7482] hover:bg-rose-50 hover:text-rose-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      {item.minOrderQty && (
                        <p className="mt-0.5 text-[11px] font-medium text-[#6c7482]">
                          Catalogue MOQ: {item.minOrderQty}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Quantity & Dimensions */}
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#4a5260]">
                        Quantity
                      </label>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateItem(item.productId, {
                              quantity: Math.max(1, Number(item.quantity || 1) - 1),
                            })
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-md border border-[#d5cfc4] bg-[#faf8f4] text-[#141923] hover:bg-[#f1ede5]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <Input
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={(e) =>
                            updateItem(item.productId, {
                              quantity: Math.max(1, Number(e.target.value) || 1),
                            })
                          }
                          className="h-9 text-center font-mono"
                        />
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateItem(item.productId, {
                              quantity: Number(item.quantity || 1) + 1,
                            })
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-md border border-[#d5cfc4] bg-[#faf8f4] text-[#141923] hover:bg-[#f1ede5]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {item.requiresDimensions ? (
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#4a5260]">
                          Dimensions ({item.unit || "ft"})
                        </label>
                        <div className="flex items-center gap-1.5">
                          <Input
                            placeholder="W"
                            value={item.width || ""}
                            onChange={(e) =>
                              updateItem(item.productId, { width: e.target.value })
                            }
                            className="h-9 font-mono text-xs"
                          />
                          <span className="text-xs text-[#6c7482]">×</span>
                          <Input
                            placeholder="H"
                            value={item.height || ""}
                            onChange={(e) =>
                              updateItem(item.productId, { height: e.target.value })
                            }
                            className="h-9 font-mono text-xs"
                          />
                          <select
                            aria-label="Measurement unit"
                            value={item.unit || "ft"}
                            onChange={(e) =>
                              updateItem(item.productId, { unit: e.target.value })
                            }
                            className="h-9 rounded-md border border-[#d5cfc4] bg-white px-2 text-xs text-[#141923]"
                          >
                            <option value="ft">ft</option>
                            <option value="inches">in</option>
                            <option value="mm">mm</option>
                          </select>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#4a5260]">
                          Unit
                        </label>
                        <select
                          aria-label="Item unit"
                          value={item.unit || "pieces"}
                          onChange={(e) =>
                            updateItem(item.productId, { unit: e.target.value })
                          }
                          className="h-9 w-full rounded-md border border-[#d5cfc4] bg-white px-2.5 text-xs text-[#141923]"
                        >
                          <option value="pieces">Pieces</option>
                          <option value="sets">Sets</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Notes */}
                  <div className="mt-3">
                    <Input
                      placeholder="Specific requirements (e.g., warm white LED, installation)..."
                      value={item.notes || ""}
                      onChange={(e) =>
                        updateItem(item.productId, { notes: e.target.value })
                      }
                      className="h-9 text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="space-y-3 border-t border-[#e2ddd4] bg-white p-5">
            <p className="text-xs text-[#4a5260]">
              Custom pricing depends on dimensions, material grade, and site mounting. Submit for a formal business quotation.
            </p>
            <div className="flex flex-col gap-2">
              <Link href="/quote/" onClick={onClose} className="w-full">
                <Button variant="accent" size="lg" className="w-full">
                  Request a Combined Quote
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <WhatsAppPreviewButton
                  items={items}
                  label="Preview WhatsApp"
                  variant="outline"
                  size="sm"
                  className="flex-1"
                />
                {confirmClear ? (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      clearCart();
                      setConfirmClear(false);
                    }}
                  >
                    Confirm Clear
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setConfirmClear(true)}
                  >
                    Clear List
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
