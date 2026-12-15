"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, FileText } from "lucide-react";
import { businessConfig } from "@/config/business";
import { useQuoteCart } from "@/context/QuoteContext";
import { WhatsAppPreviewModal } from "@/components/contact/WhatsAppPreviewModal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export function MobileStickyBar() {
  const { items, itemCount, hydrated } = useQuoteCart();
  const [waOpen, setWaOpen] = useState(false);

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e2ddd4] bg-white/95 px-3 py-2 shadow-[0_-4px_16px_rgba(20,25,35,0.08)] backdrop-blur-sm md:hidden">
        <div className="grid grid-cols-3 gap-2">
          {businessConfig.contact.primaryPhone.verified ? (
            <a
              href={businessConfig.contact.primaryPhone.href}
              className="flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#d5cfc4] bg-[#faf8f4] text-xs font-semibold text-[#141923]"
            >
              <Phone className="h-3.5 w-3.5 text-[#0f3d66]" />
              <span>Call</span>
            </a>
          ) : (
            <span className="flex h-10 items-center justify-center rounded-md border border-[#e2ddd4] bg-[#f1ede5] text-xs font-medium text-[#6c7482]">
              Call N/A
            </span>
          )}

          <button
            type="button"
            onClick={() => setWaOpen(true)}
            className="flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#d5cfc4] bg-[#faf8f4] text-xs font-semibold text-[#141923]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>WhatsApp</span>
          </button>

          <Link
            href="/quote/"
            className="flex h-10 items-center justify-center gap-1.5 rounded-md bg-[#d95d24] text-xs font-semibold text-white"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Quote{hydrated && itemCount > 0 ? ` (${itemCount})` : ""}</span>
          </Link>
        </div>
      </div>

      <WhatsAppPreviewModal
        open={waOpen}
        onClose={() => setWaOpen(false)}
        items={items}
      />
    </>
  );
}
