import Link from "next/link";
import { FileSpreadsheet, Database, ArrowRight } from "lucide-react";
import { businessConfig } from "@/config/business";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Star Litho Digital Printing handles quotation lists and customer enquiry submissions.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <Badge variant="outline">Transparency &amp; Privacy</Badge>
      <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#111318]">
        Privacy Policy &amp; Enquiry Data Notice
      </h1>

      <div className="mt-8 space-y-6 rounded-xl border border-[#e4ddd0] bg-white p-6 text-sm leading-relaxed text-[#4a4f5a] sm:p-8">
        <section className="space-y-2">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-[#111318]">
            <FileSpreadsheet className="h-4 w-4 text-[#c6922c]" />
            Quotation &amp; Contact Enquiries
          </h2>
          <p>
            Details submitted through our quotation, bulk order, and contact forms—including your name, company name, contact number, email address, and project dimensions—are used solely to prepare your printing estimate and coordinate production with our Chennai and Sivakasi teams ({businessConfig.contact.email.address}).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-[#111318]">
            <Database className="h-4 w-4 text-[#c6922c]" />
            Browser Storage for Your Quote List
          </h2>
          <p>
            Your browser&apos;s Local Storage is used only to keep your selected products, quantities, and dimensions inside your Quote List across page refreshes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-[#111318]">
            External Links
          </h2>
          <p>
            External links to Google Business Profile, Google Maps directions, WhatsApp, and IndiaMART open third-party platforms governed by their respective privacy policies.
          </p>
        </section>

        <div className="border-t border-[#e4ddd0] pt-5">
          <Link href="/quote/">
            <Button>
              Return to Quotation Form
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
