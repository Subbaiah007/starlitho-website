import { Suspense } from "react";
import { ProductsCatalogClient } from "@/components/products/ProductsCatalogClient";

export const metadata = {
  title: "Products & Services Catalogue",
  description:
    "Browse Star Litho's 34 commercial signage, 3D acrylic LED boards, ACP glow signs, banners, vinyl printing, standees, posters, danglers, and corporate gifts.",
  alternates: { canonical: "/products/" },
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="h-10 w-64 animate-pulse rounded bg-[#e2ddd4]" />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-lg border border-[#e2ddd4] bg-white"
              />
            ))}
          </div>
        </div>
      }
    >
      <ProductsCatalogClient />
    </Suspense>
  );
}
