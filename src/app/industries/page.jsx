import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { industries } from "@/data/industries";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Industries We Serve",
  description:
    "Industry-specific signage, LED boards, ACP cladding, and vinyl printing solutions for retail, healthcare, offices, hospitality, events, and campuses.",
  alternates: { canonical: "/industries/" },
};

export default function IndustriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="border-b border-[#e2ddd4] pb-8">
        <Badge variant="outline">Sector-Specific Solutions</Badge>
        <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#141923] sm:text-4xl">
          Industries We Serve
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4a5260] sm:text-base">
          Every sector demands different visibility, weatherproofing, and mounting standards. Discover verified Star Litho signage and printing services matched to your business environment.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {industries.map((industry) => (
          <article
            key={industry.id}
            className="flex flex-col overflow-hidden rounded-xl border border-[#e2ddd4] bg-white shadow-2xs"
          >
            <div className="aspect-[16/9] overflow-hidden border-b border-[#e2ddd4]">
              <img
                src={industry.image}
                alt={industry.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h2 className="font-heading text-xl font-bold text-[#141923]">
                {industry.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4a5260]">
                {industry.summary}
              </p>

              <div className="mt-5 flex-1 space-y-2 border-t border-[#f1ede5] pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0f3d66]">
                  Recommended Verified Services
                </p>
                <ul className="space-y-1.5">
                  {industry.recommendedServices.map((srv, idx) => {
                    const slug = industry.productSlugs[idx];
                    return (
                      <li key={srv} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#d95d24]" />
                        {slug ? (
                          <Link
                            href={`/products/${slug}/`}
                            className="font-medium text-[#141923] hover:text-[#0f3d66] hover:underline"
                          >
                            {srv}
                          </Link>
                        ) : (
                          <span>{srv}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/quote/">
                  <Button variant="accent" size="sm">
                    Request Sector Quote
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
                <Link href="/bulk-orders/">
                  <Button variant="outline" size="sm">
                    Bulk / Multi-Branch Enquiry
                  </Button>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
