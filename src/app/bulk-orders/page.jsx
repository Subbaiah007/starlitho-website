import Link from "next/link";
import { Building2, CheckCircle2, ArrowRight } from "lucide-react";
import { BulkOrderFormClient } from "@/components/quote/BulkOrderFormClient";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Corporate & Bulk Orders",
  description:
    "Bulk signage manufacturing, ACP facade cladding, corporate shop boards, and multi-branch in-shop branding enquiries with Star Litho Digital Printing.",
  alternates: { canonical: "/bulk-orders/" },
};

const TARGET_SECTORS = [
  "Retail Chains & Franchise Showrooms",
  "Corporate Offices & Commercial Buildings",
  "Advertising & Brand Activation Agencies",
  "Event & Exhibition Organisers",
  "Schools, Colleges & Institutions",
  "Restaurants, Cafes & Hospitality",
  "Factories & Industrial Estates",
  "Hospitals, Clinics & Pharmacy Networks",
];

export default function BulkOrdersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <Badge>B2B &amp; Multi-Branch Printing</Badge>
          <h1 className="font-heading text-3xl font-extrabold text-[#141923] sm:text-4xl">
            Corporate &amp; Bulk Order Enquiries
          </h1>
          <p className="text-base leading-relaxed text-[#4a5260]">
            Star Litho Digital Printing supports commercial rollouts, bulk signage manufacturing, and on-site ACP cladding works contracts for businesses across Chennai and Tamil Nadu.
          </p>

          <div className="rounded-lg border border-[#e2ddd4] bg-white p-5">
            <h2 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-[#0f3d66]">
              <Building2 className="h-4 w-4" />
              Sectors Supported
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              {TARGET_SECTORS.map((sector) => (
                <li
                  key={sector}
                  className="flex items-center gap-2 text-sm text-[#141923]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#d95d24]" />
                  <span>{sector}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#e2ddd4] bg-[#faf8f4] p-5 text-sm text-[#4a5260]">
            <p className="font-heading font-bold text-[#141923]">
              GST Billing &amp; Verified Enterprise Profile
            </p>
            <p className="mt-1 text-xs leading-relaxed">
              Registered Proprietorship with GSTIN <span className="font-mono font-semibold text-[#141923]">33AUKPM6400C2Z2</span>, supporting Bank Transfer, Cheque, DD, Cash, and Online payments with Road dispatch.
            </p>
            <Link href="/products/" className="mt-3 inline-flex">
              <Button variant="outline" size="sm">
                Browse Individual Specs
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <BulkOrderFormClient />
        </div>
      </div>
    </div>
  );
}
