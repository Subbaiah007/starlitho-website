import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Building,
  Clock,
  ArrowRight,
  ExternalLink,
  Printer,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { clients } from "@/data/clients";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About Us",
  description:
    "Established in 2011, Star Litho Digital Printing operates digital printing & signage works in Chennai and an offset plant in Sivakasi.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Header */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="space-y-5 lg:col-span-6">
          <Badge variant="outline">
            Established {businessConfig.establishedYear} • {businessConfig.tagline}
          </Badge>
          <h1 className="font-heading text-3xl font-extrabold text-[#111318] sm:text-4xl">
            About {businessConfig.officialName}
          </h1>
          <p className="text-base leading-relaxed text-[#4a4f5a]">
            {businessConfig.historySummary}
          </p>
          <p className="text-sm leading-relaxed text-[#4a4f5a]">
            Directed by proprietor{" "}
            <strong className="text-[#111318]">{businessConfig.proprietor}</strong>, we serve businesses across{" "}
            <strong className="text-[#111318]">
              {businessConfig.serviceRegions.join(", ")}
            </strong>{" "}
            from our digital &amp; signage plant in Maduravoyal, Chennai and our offset printing facility in Sivakasi.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/products/">
              <Button>
                Explore Products &amp; Services
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/quote/">
              <Button variant="accent">Request a Quotation</Button>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-[#e4ddd0] bg-[#111318] p-8 text-center text-white shadow-sm">
            <img
              src={businessConfig.branding.lockupImage}
              alt="Star Litho Official Gold Crest Logo"
              className="mx-auto h-56 w-auto object-contain"
            />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              {businessConfig.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* Plants & Machinery */}
      <section className="mt-14">
        <h2 className="font-heading text-2xl font-extrabold text-[#111318]">
          Our Plants &amp; Machinery
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {businessConfig.plants.map((plant) => (
            <div
              key={plant.name}
              className="rounded-xl border border-[#e4ddd0] bg-white p-6"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#a8791e]">
                {plant.type}
              </p>
              <h3 className="mt-1 font-heading text-lg font-bold text-[#111318]">
                {plant.name}
              </h3>
              <p className="mt-2 flex items-start gap-2 text-sm text-[#4a4f5a]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c6922c]" />
                <span>{plant.address}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {businessConfig.machinery.map((m) => (
            <div
              key={m.name}
              className="overflow-hidden rounded-xl border border-[#e4ddd0] bg-white"
            >
              <div className="flex aspect-[16/9] items-center justify-center border-b border-[#e4ddd0] bg-white p-6">
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="max-h-full w-auto object-contain"
                />
              </div>
              <div className="p-6">
                <h3 className="flex items-center gap-2 font-heading text-base font-bold text-[#111318]">
                  <Printer className="h-4 w-4 text-[#c6922c]" />
                  {m.name}
                </h3>
                <p className="mt-2 text-sm text-[#4a4f5a]">{m.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Factsheet */}
      <section className="mt-14 rounded-xl border border-[#e4ddd0] bg-white p-6 sm:p-8">
        <h2 className="font-heading text-xl font-bold text-[#111318]">
          Company Factsheet
        </h2>

        <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border border-[#f3efe6] bg-[#faf8f3] p-4">
            <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#a8791e]">
              <Building className="h-4 w-4" />
              Proprietor &amp; History
            </dt>
            <dd className="mt-2 text-sm font-semibold text-[#111318]">
              {businessConfig.proprietor} ({businessConfig.legalStatus})
            </dd>
            <dd className="mt-1 text-xs text-[#4a4f5a]">
              Established: {businessConfig.establishedYear} • Service Area: Tamil Nadu, Karnataka &amp; Hyderabad
            </dd>
          </div>

          <div className="rounded-lg border border-[#f3efe6] bg-[#faf8f3] p-4">
            <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#a8791e]">
              <ShieldCheck className="h-4 w-4" />
              Tax &amp; Trade Verification
            </dt>
            <dd className="mt-2 font-mono text-sm font-semibold text-[#111318]">
              GSTIN: {businessConfig.gstNumber}
            </dd>
            <dd className="mt-1 text-xs text-[#4a4f5a]">
              IndiaMART TrustSEAL ID: {businessConfig.trustSealId} • HSN: {businessConfig.hsnCodes.join(", ")}
            </dd>
          </div>

          <div className="rounded-lg border border-[#f3efe6] bg-[#faf8f3] p-4">
            <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#a8791e]">
              <Clock className="h-4 w-4" />
              Operating Hours
            </dt>
            <dd className="mt-2 text-sm font-semibold text-[#111318]">
              Mon–Fri: 10:00 AM – 8:00 PM
            </dd>
            <dd className="mt-1 text-xs text-[#4a4f5a]">
              Saturday: 10:00 AM – 3:00 PM • Sunday: Closed
            </dd>
          </div>

          <div className="rounded-lg border border-[#f3efe6] bg-[#faf8f3] p-4 sm:col-span-2">
            <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#a8791e]">
              <MapPin className="h-4 w-4" />
              Chennai Plant &amp; Workshop
            </dt>
            <dd className="mt-2 text-sm font-semibold text-[#111318]">
              {businessConfig.address.full}
            </dd>
            <dd className="mt-1 text-xs text-[#4a4f5a]">
              Plus Code: {businessConfig.address.plusCode} • Offset Plant: No.151, North Car Street, Sivakasi - 626 123
            </dd>
          </div>

          <div className="rounded-lg border border-[#f3efe6] bg-[#faf8f3] p-4">
            <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#a8791e]">
              <Phone className="h-4 w-4" />
              Phone, WhatsApp &amp; Email
            </dt>
            <dd className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-semibold text-[#111318]">
              <a
                href={businessConfig.contact.primaryPhone.href}
                className="text-[#111318] hover:underline"
              >
                {businessConfig.contact.primaryPhone.display}
              </a>
              {businessConfig.contact.secondaryPhone.verified && (
                <>
                  <span className="text-[#8a8f98]">/</span>
                  <a
                    href={businessConfig.contact.secondaryPhone.href}
                    className="text-[#111318] hover:underline"
                  >
                    {businessConfig.contact.secondaryPhone.display}
                  </a>
                </>
              )}
            </dd>
            <dd className="mt-1 text-xs font-medium text-emerald-800">
              WhatsApp:{" "}
              <a
                href={businessConfig.contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {businessConfig.contact.whatsapp.display}
              </a>
            </dd>
            <dd className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#111318]">
              <Mail className="h-3.5 w-3.5 text-[#c6922c]" />
              <a
                href={businessConfig.contact.email.href}
                className="hover:underline"
              >
                {businessConfig.contact.email.address}
              </a>
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-[#e4ddd0] pt-6">
          <a
            href={businessConfig.profiles.googleBusiness.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="sm">
              Google Business Profile <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </a>
          <a
            href={businessConfig.profiles.indiamart.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="sm">
              IndiaMART Verified Profile <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </a>
          <Link href="/contact/" className="ml-auto">
            <Button size="sm">Contact Us</Button>
          </Link>
        </div>
      </section>

      {/* Client Roster */}
      <section className="mt-14">
        <h2 className="font-heading text-2xl font-extrabold text-[#111318]">
          Our Clients
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {clients.map((client) => (
            <div
              key={client.name}
              className="flex h-24 items-center justify-center rounded-lg border border-[#e4ddd0] bg-white p-4"
            >
              {client.image ? (
                <img
                  src={client.image}
                  alt={client.name}
                  loading="lazy"
                  className="max-h-14 w-auto object-contain"
                />
              ) : (
                <div className="text-center leading-tight">
                  <p className="font-heading text-base font-extrabold tracking-[0.04em] text-[#111318] sm:text-lg">
                    {client.wordmark || client.name}
                  </p>
                  {client.sector && (
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a8791e]">
                      {client.sector}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
