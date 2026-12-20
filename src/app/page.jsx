import Link from "next/link";
import {
  ArrowRight,
  Phone,
  MapPin,
  Star,
  ExternalLink,
  CheckCircle2,
  Building2,
  ClipboardList,
  Layers,
  ShieldCheck,
  Printer,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { businessRequirements } from "@/data/categories";
import { projects } from "@/data/projects";
import { clients } from "@/data/clients";
import { faqs } from "@/data/faqs";
import { getFeaturedProducts } from "@/services/productService";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/products/ProductCard";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { Reveal } from "@/components/home/HomeMotion";
import { WhatsAppPreviewButton } from "@/components/contact/WhatsAppPreviewModal";

export default function HomePage() {
  const allFeatured = getFeaturedProducts();
  const ss304 = allFeatured.find((p) => p.slug === "ss304-board-printing");
  const featuredProducts = ss304
    ? [
        ...allFeatured.filter((p) => p.slug !== "ss304-board-printing").slice(0, 1),
        ss304,
        ...allFeatured.filter((p) => p.slug !== "ss304-board-printing").slice(1),
      ].slice(0, 6)
    : allFeatured.slice(0, 6);
  const recentWorks = projects.slice(0, 6);

  const siteBaseUrl =
    businessConfig.deployment.productionDomain || "https://www.starlitho.in";

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: businessConfig.officialName,
    url: siteBaseUrl,
    logo: `${siteBaseUrl}${businessConfig.branding.crestImage}`,
    image: `${siteBaseUrl}/images/studio/hero-branded-logo.jpg`,
    telephone: businessConfig.contact.primaryPhone.e164,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: businessConfig.contact.primaryPhone.e164,
        contactType: "customer service",
        areaServed: "IN",
      },
      ...(businessConfig.contact.secondaryPhone.verified
        ? [
            {
              "@type": "ContactPoint",
              telephone: businessConfig.contact.secondaryPhone.e164,
              contactType: "sales",
              areaServed: "IN",
            },
          ]
        : []),
    ],
    email: businessConfig.contact.email.address,
    foundingDate: String(businessConfig.establishedYear),
    areaServed: businessConfig.serviceRegions,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessConfig.address.street,
      addressLocality: businessConfig.address.city,
      addressRegion: businessConfig.address.state,
      postalCode: businessConfig.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: businessConfig.address.coordinates.lat,
      longitude: businessConfig.address.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:00",
        closes: "15:00",
      },
    ],
    department: [
      {
        "@type": "LocalBusiness",
        name: "Star Litho Offset Plant — Sivakasi",
        address: {
          "@type": "PostalAddress",
          streetAddress: "No.151, North Car Street",
          addressLocality: "Sivakasi",
          addressRegion: "Tamil Nadu",
          postalCode: "626123",
          addressCountry: "IN",
        },
      },
    ],
    sameAs: [
      businessConfig.profiles.googleBusiness.url,
      businessConfig.profiles.indiamart.profileUrl,
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Section — Official Star Litho Obsidian & Gold Foil Identity */}
      <section className="relative overflow-hidden border-b border-[#c6922c]/30 bg-[#0d0f13] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-sm border border-[#c6922c]/40 bg-[#171a21] px-3 py-1 text-xs font-semibold text-[#e5bf65]">
              <span className="h-2 w-2 rounded-full bg-[#c6922c]" />
              <span>
                Est. {businessConfig.establishedYear} • Chennai &amp; Sivakasi Plants • Tamil Nadu, Karnataka &amp; Hyderabad
              </span>
            </div>

            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
              {businessConfig.tagline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {businessConfig.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/products/">
                <Button variant="accent" size="lg">
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/quote/">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-[#c6922c]/50 bg-[#171a21] text-white hover:bg-[#232732] hover:text-white"
                >
                  Request a Free Quote
                </Button>
              </Link>
              <WhatsAppPreviewButton
                label="WhatsApp Enquiry"
                variant="ghost"
                size="lg"
                className="text-slate-200 hover:bg-[#1e222b] hover:text-white"
              />
            </div>

            {/* Verified Credentials */}
            <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Established
                </p>
                <p className="mt-1 font-heading text-base font-bold text-[#e5bf65]">
                  Since {businessConfig.establishedYear}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Google Rating
                </p>
                <p className="mt-1 flex items-center gap-1.5 font-heading text-base font-bold text-white">
                  <span>{businessConfig.profiles.googleBusiness.rating.toFixed(1)}</span>
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-normal text-slate-400">
                    ({businessConfig.profiles.googleBusiness.reviewCount} reviews)
                  </span>
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Direct Desk
                </p>
                <div className="mt-1 flex flex-col gap-0.5">
                  <a
                    href={businessConfig.contact.primaryPhone.href}
                    className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#e5bf65] hover:text-amber-200 xl:text-base"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    {businessConfig.contact.primaryPhone.display}
                  </a>
                  {businessConfig.contact.secondaryPhone.verified && (
                    <a
                      href={businessConfig.contact.secondaryPhone.href}
                      className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#e5bf65] hover:text-amber-200 xl:text-base"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0" />
                      {businessConfig.contact.secondaryPhone.display}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-lg border border-[#c6922c]/45 bg-[#0b0d12] shadow-2xl">
              <img
                src="/images/studio/hero-branded-logo.jpg"
                alt="Star Litho Digital Printing official crest logo and brand showcase — Digital, Offset, 3D LED Signage & SS 304 Board Printing"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#c6922c]/30 bg-[#0a0c0f] px-4 py-3 text-xs text-slate-300">
                <span className="font-medium text-[#e5bf65]">
                  Digital, Solvent, Eco-Solvent, Offset &amp; SS 304 Printing
                </span>
                <span className="font-mono text-[11px] text-slate-300">
                  GST: {businessConfig.gstNumber}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strong Foundations & History (Brochure Page 2) */}
      <section className="border-b border-[#e4ddd0] bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a8791e]">
              Strong Foundations • Since {businessConfig.establishedYear}
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#111318] sm:text-3xl">
              High-Volume Digital &amp; Offset Printing Across South India
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4a4f5a]">
              {businessConfig.historySummary}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4a4f5a]">
              Operating from our{" "}
              <strong className="font-semibold text-[#111318]">
                Maduravoyal, Chennai
              </strong>{" "}
              all-printing works and our dedicated{" "}
              <strong className="font-semibold text-[#111318]">
                Sivakasi Offset Plant
              </strong>
              , we deliver corporate and retail branding jobs across{" "}
              <strong className="font-semibold text-[#111318]">
                {businessConfig.serviceRegions.join(", ")}
              </strong>
              .
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/about/">
                <Button variant="outline">More About Us</Button>
              </Link>
              <Link href="/contact/">
                <Button variant="secondary">Visit Our Chennai Plant</Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
            {[
              {
                title: "ACP Glow & Backlit Boards",
                text: "3D acrylic LED letters, ACP glow sign boards & 24x7 light boxes",
              },
              {
                title: "Banners & Vinyl Stickers",
                text: "Wide-format solvent & eco-solvent prints for indoor/outdoor sites",
              },
              {
                title: "Standees, Posters & Danglers",
                text: "Promotional POS media, bulk offset posters & retail danglers",
              },
              {
                title: "Corporate Gifts & Branding",
                text: "Custom diaries, welcome kits & multi-branch brand rollouts",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-[#e4ddd0] bg-[#faf8f3] p-4"
              >
                <h3 className="font-heading text-sm font-bold text-[#111318]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4a4f5a]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products and Services */}
      <section className="bg-[#faf8f3] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a8791e]">
                  Product We Do
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#111318] sm:text-3xl">
                  Featured Signage &amp; Printing Services
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#4a4f5a]">
                  Add one or multiple items to your Quote List to request a custom estimate tailored to your dimensions and quantities.
                </p>
              </div>
              <Link href="/products/">
                <Button variant="outline">
                  View All Services
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Production Machinery & Plants (Brochure Page 3 & 4) */}
      <section className="border-y border-[#c6922c]/30 bg-[#111318] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#e5bf65]">
              <Printer className="h-4 w-4" />
              In-House Production Capabilities
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-white sm:text-3xl">
              Solvent, Eco-Solvent &amp; Multi-Colour Offset Machinery
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Dedicated production facilities in Maduravoyal (Chennai) and Sivakasi equipped for both rapid wide-format signage and high-volume offset runs.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {businessConfig.machinery.map((machine) => (
              <div
                key={machine.name}
                className="overflow-hidden rounded-xl border border-[#c6922c]/40 bg-[#181b22]"
              >
                <div className="flex aspect-[16/10] items-center justify-center bg-white p-6">
                  <img
                    src={machine.image}
                    alt={machine.name}
                    loading="lazy"
                    className="max-h-full w-auto object-contain"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg font-bold text-[#e5bf65]">
                    {machine.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {machine.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Business Requirement */}
      <section className="border-b border-[#e4ddd0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a8791e]">
                Requirement-Led Discovery
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#111318] sm:text-3xl">
                Browse by Business Requirement
              </h2>
              <p className="mt-2 text-sm text-[#4a4f5a]">
                Start directly from your storefront, office, event, or promotional rollout need.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {businessRequirements.map((req) => (
              <Link
                key={req.id}
                href={`/products/?category=${encodeURIComponent(req.categoryFilter)}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#e4ddd0] bg-[#faf8f3] transition-all hover:border-[#c6922c] hover:bg-white hover:shadow-sm"
              >
                <div className="aspect-[16/9] overflow-hidden border-b border-[#e4ddd0]">
                  <img
                    src={req.image}
                    alt={req.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading text-lg font-bold text-[#111318] group-hover:text-[#a8791e]">
                    {req.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#a8791e]">
                    {req.subtitle}
                  </p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4a4f5a]">
                    {req.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111318]">
                    Explore Matching Services
                    <ArrowRight className="h-3.5 w-3.5 text-[#c6922c] transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Clients (Brochure Page 3) */}
      <section className="border-b border-[#e4ddd0] bg-[#faf8f3] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a8791e]">
              Trusted by Leading Brands
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#111318] sm:text-3xl">
              Our Clients
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#4a4f5a]">
              Delivering signage, promotional displays, and bulk commercial printing across retail, FMCG, finance, healthcare, and automotive brands.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {clients.map((client) => (
              <div
                key={client.name}
                className="flex h-24 items-center justify-center rounded-lg border border-[#e4ddd0] bg-white p-4 shadow-2xs"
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
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-b border-[#e4ddd0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a8791e]">
              Why Businesses Choose Star Litho
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#111318] sm:text-3xl">
              Built for High-Volume Brand Execution
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Layers,
                title: "Two Dedicated Plants",
                desc: "All printing & digital signage in Maduravoyal, Chennai alongside dedicated multi-colour offset production in Sivakasi.",
              },
              {
                icon: ClipboardList,
                title: "Multi-Product Quote List",
                desc: "Bundle exterior ACP glow boards, standees, danglers, and vinyl graphics in a single quotation request.",
              },
              {
                icon: ShieldCheck,
                title: "GST Verified Manufacturer",
                desc: "Registered GST manufacturer (33AUKPM6400C2Z2) established in 2017 with transparent rates and specifications.",
              },
              {
                icon: MapPin,
                title: "South India Coverage",
                desc: "Serving corporate offices, retail chains, and promotional rollouts across Tamil Nadu, Karnataka & Hyderabad.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-[#e4ddd0] bg-[#faf8f3] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#111318] text-[#e5bf65]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-[#111318]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a4f5a]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Recent Works */}
      <section className="border-b border-[#e4ddd0] bg-[#faf8f3] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Badge variant="outline">Portfolio &amp; Products</Badge>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#111318] sm:text-3xl">
                Our Works &amp; Signage Showcase
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#4a4f5a]">
                Explore ACP glow sign boards, backlit displays, outdoor banners, interior vinyl graphics, standees, posters, and corporate gifts.
              </p>
            </div>
            <Link href="/our-works/">
              <Button variant="outline">
                Open Full Gallery
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentWorks.map((work) => (
              <div
                key={work.id}
                className="overflow-hidden rounded-lg border border-[#e4ddd0] bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-[#e4ddd0]">
                  <img
                    src={work.image}
                    alt={work.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#a8791e]">
                    {work.category}
                  </p>
                  <h3 className="mt-1 font-heading text-base font-bold text-[#111318]">
                    {work.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4a4f5a]">
                    {work.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#e4ddd0] pt-3">
                    <Link
                      href={`/products/${work.relatedProductSlug}/`}
                      className="text-xs font-semibold text-[#111318] hover:underline"
                    >
                      View Service
                    </Link>
                    <Link
                      href={`/quote/?product=${encodeURIComponent(work.relatedProductSlug)}`}
                      className="text-xs font-semibold text-[#a8791e] hover:underline"
                    >
                      Request Similar Work
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-print-grid border-b border-[#e4ddd0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a8791e]">
              Simple Enquiry Workflow
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#111318] sm:text-3xl">
              How It Works
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Choose your printing service",
                desc: "Select individual signage, offset, or digital printing services—or bundle several items in your Quote List.",
              },
              {
                step: "02",
                title: "Share your requirements",
                desc: "Enter approximate dimensions, material preference, artwork readiness, and site location.",
              },
              {
                step: "03",
                title: "Receive a customised quotation",
                desc: "Star Litho reviews your specification and prepares a tailored quotation based on size and finish.",
              },
              {
                step: "04",
                title: "Confirm your printing order",
                desc: "Finalise artwork, schedule site measurement if required, and confirm production directly with our team.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative rounded-lg border border-[#e4ddd0] bg-[#faf8f3] p-6"
              >
                <span className="font-mono text-2xl font-extrabold text-[#c6922c]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-[#111318]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a4f5a]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate and Bulk Orders */}
      <section className="border-y border-[#c6922c]/30 bg-[#111318] py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-sm border border-[#c6922c]/40 bg-[#1c2029] px-3 py-1 text-xs font-semibold tracking-wide text-[#e5bf65]">
              <Building2 className="h-4 w-4" />
              <span>Tamil Nadu • Karnataka • Hyderabad</span>
            </div>
            <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">
              Planning Corporate Signage or High-Volume Print Rollouts?
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Submit bulk requirements for ACP glow boards, banners, standees, posters, danglers, vinyl branding, or corporate gift kits.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/bulk-orders/">
              <Button variant="accent" size="lg">
                Request Bulk Quote
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/industries/">
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                View Industries Served
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Google Business Profile */}
      <section className="border-b border-[#e4ddd0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a8791e]">
                Verified Google Business Profile
              </p>
              <h2 className="font-heading text-2xl font-extrabold text-[#111318] sm:text-3xl">
                {businessConfig.officialName} on Google
              </h2>
              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-2 rounded-md border border-[#e4ddd0] bg-[#faf8f3] px-4 py-2">
                  <span className="font-heading text-2xl font-extrabold text-[#111318]">
                    {businessConfig.profiles.googleBusiness.rating.toFixed(1)}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#4a4f5a]">
                    ({businessConfig.profiles.googleBusiness.reviewCount} Google reviews)
                  </span>
                </div>
                <Badge variant="secondary">
                  Category: {businessConfig.profiles.googleBusiness.category}
                </Badge>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {businessConfig.profiles.googleBusiness.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-lg border border-[#e4ddd0] bg-[#faf8f3] p-4"
                  >
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#111318]">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                    <p className="mt-2 text-[11px] font-semibold text-[#696e79]">
                      — {rev.author} ({rev.relativeTime})
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={businessConfig.profiles.googleBusiness.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button>
                    View on Google
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </a>
                <a
                  href={businessConfig.profiles.googleBusiness.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline">
                    Get Directions
                    <MapPin className="h-4 w-4" />
                  </Button>
                </a>
                <a
                  href={businessConfig.profiles.googleBusiness.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="secondary">Leave a Google Review</Button>
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5">
              <div className="w-full max-w-xs rounded-xl border border-[#e4ddd0] bg-[#faf8f3] p-6 text-center shadow-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                  Scan Official Google QR
                </p>
                <div className="mt-4 rounded-lg border border-[#e4ddd0] bg-white p-4">
                  <img
                    src={businessConfig.profiles.googleBusiness.qrImage}
                    alt="Official Google Business Profile QR code for Star Litho Digital Printing"
                    className="mx-auto aspect-square w-full max-w-[220px]"
                  />
                </div>
                <p className="mt-3 font-heading text-sm font-bold text-[#111318]">
                  {businessConfig.officialName}
                </p>
                <p className="mt-1 text-xs text-[#4a4f5a]">
                  Scan with any smartphone camera to view directions, hours, and Google reviews.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-[#faf8f3] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a8791e]">
              Common Questions
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#111318] sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-[#e4ddd0] bg-white py-16">
        <div className="mx-auto max-w-5xl rounded-xl border border-[#c6922c]/40 bg-[#0d0f13] px-6 py-12 text-center text-white sm:px-12">
          <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">
            Have a Printing Requirement? Let&apos;s Discuss It.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Start a single-product or multi-product quotation request, call our Chennai desk directly, or message us on WhatsApp.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/quote/">
              <Button variant="accent" size="lg">
                Start Quotation Request
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href={businessConfig.contact.primaryPhone.href}>
              <Button
                variant="outline"
                size="lg"
                className="border-slate-600 bg-[#171a21] text-white hover:bg-[#232732] hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#e5bf65]" />
                Call {businessConfig.contact.primaryPhone.display}
              </Button>
            </a>
            {businessConfig.contact.secondaryPhone.verified && (
              <a href={businessConfig.contact.secondaryPhone.href}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-slate-600 bg-[#171a21] text-white hover:bg-[#232732] hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#e5bf65]" />
                  Call {businessConfig.contact.secondaryPhone.display}
                </Button>
              </a>
            )}
            <WhatsAppPreviewButton
              label={`WhatsApp ${businessConfig.contact.whatsapp.display}`}
              variant="ghost"
              size="lg"
              className="text-slate-200 hover:bg-[#1e222b] hover:text-white"
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#c6922c]" />
              Chennai &amp; Sivakasi Production Plants
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#c6922c]" />
              Multi-product quote list supported
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
