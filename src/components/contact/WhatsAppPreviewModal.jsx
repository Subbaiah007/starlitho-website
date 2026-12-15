"use client";

import { useState } from "react";
import { Copy, Check, ExternalLink } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { businessConfig } from "@/config/business";
import { buildWhatsAppMessage } from "@/lib/utils";
import { trackLeadEvent } from "@/lib/analytics";

export function WhatsAppPreviewModal({
  open,
  onClose,
  items = [],
  referenceNumber = "",
  customerName = "",
  city = "",
  additionalRequirements = "",
}) {
  const [copied, setCopied] = useState(false);

  const message = buildWhatsAppMessage({
    items,
    referenceNumber,
    customerName,
    city,
    additionalRequirements,
  });

  const waUrl = businessConfig.contact.whatsapp.verified
    ? `${businessConfig.contact.whatsapp.href}?text=${encodeURIComponent(message)}`
    : null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="WhatsApp Enquiry Message"
      description={
        businessConfig.contact.whatsapp.verified
          ? `Review your pre-filled enquiry message before sending to ${businessConfig.contact.whatsapp.display} on WhatsApp.`
          : "Formatted message ready to copy."
      }
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4a5260]">
              Pre-filled Message
            </span>
            {businessConfig.contact.whatsapp.verified && (
              <Badge variant="success">
                WhatsApp: {businessConfig.contact.whatsapp.display}
              </Badge>
            )}
          </div>
          <pre className="max-h-64 overflow-y-auto whitespace-pre-wrap rounded-md border border-[#e2ddd4] bg-[#faf8f4] p-4 font-mono text-xs leading-relaxed text-[#141923]">
            {message}
          </pre>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button variant="secondary" onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-700" />
                Copied Message
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Message
              </>
            )}
          </Button>
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackLeadEvent("whatsapp_click", {
                  item_count: items.length,
                  reference_id: referenceNumber || "direct",
                })
              }
            >
              <Button variant="accent">
                <WhatsAppIcon className="h-4 w-4 text-white" />
                Open in WhatsApp
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
          )}
        </div>
      </div>
    </Dialog>
  );
}

export function WhatsAppPreviewButton({
  items = [],
  referenceNumber = "",
  customerName = "",
  city = "",
  additionalRequirements = "",
  label = "WhatsApp Enquiry",
  variant = "outline",
  size = "default",
  className = "",
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant={variant}
        size={size}
        className={className}
        onClick={() => setOpen(true)}
      >
        <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
        {label}
      </Button>
      <WhatsAppPreviewModal
        open={open}
        onClose={() => setOpen(false)}
        items={items}
        referenceNumber={referenceNumber}
        customerName={customerName}
        city={city}
        additionalRequirements={additionalRequirements}
      />
    </>
  );
}
