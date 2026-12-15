import { Suspense } from "react";
import { QuoteWorkflowClient } from "@/components/quote/QuoteWorkflowClient";

export const metadata = {
  title: "Request a Quotation",
  description:
    "Request a custom or multi-product quotation for 3D LED sign boards, glow sign boards, ACP cladding, and vinyl printing from Star Litho Digital Printing.",
  alternates: { canonical: "/quote/" },
};

export default function QuotePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <div className="h-96 animate-pulse rounded-xl border border-[#e2ddd4] bg-white" />
        </div>
      }
    >
      <QuoteWorkflowClient />
    </Suspense>
  );
}
