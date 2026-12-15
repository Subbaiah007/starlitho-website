"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { productCategories } from "@/data/categories";
import { getAllProducts } from "@/services/productService";
import { ProductCard } from "@/components/products/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function ProductsCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get("category") || "all";

  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  useEffect(() => {
    setProducts(getAllProducts());
  }, []);

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (paramCat) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    const params = new URLSearchParams(searchParams.toString());
    if (catId === "all") {
      params.delete("category");
    } else {
      params.set("category", catId);
    }
    const qs = params.toString();
    router.replace(qs ? `/products/?${qs}` : "/products/", { scroll: false });
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setShowFeaturedOnly(false);
    router.replace("/products/", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (selectedCategory !== "all" && product.categoryId !== selectedCategory) {
        return false;
      }
      if (showFeaturedOnly && !product.featured) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        product.name,
        product.shortDescription,
        product.fullDescription,
        product.indiamartCategory,
        ...(product.availableMaterials || []),
        ...(product.applications || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [products, selectedCategory, showFeaturedOnly, searchQuery]);

  const hasActiveFilters =
    searchQuery.trim() !== "" || selectedCategory !== "all" || showFeaturedOnly;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Page Header */}
      <div className="border-b border-[#e2ddd4] pb-8">
        <Badge variant="outline">Official Products &amp; Services</Badge>
        <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#111318] sm:text-4xl">
          Products &amp; Signage Services
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4a4f5a] sm:text-base">
          Explore Star Litho&apos;s complete range of ACP glow sign boards, backlit signage, banners, vinyl stickers, standees, posters, danglers, and corporate gifts. Add items to your Quote List for a tailored quotation.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6c7482]" />
            <Input
              type="search"
              aria-label="Search products and signage services"
              placeholder="Search LED boards, ACP, vinyl, acrylic letters..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#d5cfc4] bg-white px-3 py-2 text-xs font-semibold text-[#141923]">
              <input
                type="checkbox"
                checked={showFeaturedOnly}
                onChange={(e) => setShowFeaturedOnly(e.target.checked)}
                className="h-4 w-4 accent-[#0f3d66]"
              />
              Featured Only
            </label>

            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="h-3.5 w-3.5" />
                Clear Filters
              </Button>
            )}
          </div>
        </div>

        {/* Category Pills (Desktop) & Select (Mobile) */}
        <div className="sm:hidden">
          <label
            htmlFor="mobile-category-select"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4a5260]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filter by Category
          </label>
          <select
            id="mobile-category-select"
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="h-10 w-full rounded-md border border-[#d5cfc4] bg-white px-3 text-sm font-medium text-[#141923]"
          >
            <option value="all">All Categories ({products.length})</option>
            {productCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="hidden flex-wrap gap-2 sm:flex">
          <button
            type="button"
            onClick={() => handleCategoryChange("all")}
            className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
              selectedCategory === "all"
                ? "border-[#111318] bg-[#111318] text-[#e5bf65]"
                : "border-[#d6cfc0] bg-white text-[#4a4f5a] hover:bg-[#faf8f3] hover:text-[#111318]"
            }`}
          >
            All Services ({products.length})
          </button>
          {productCategories.map((cat) => {
            const count = products.filter((p) => p.categoryId === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#111318] bg-[#111318] text-[#e5bf65]"
                    : "border-[#d6cfc0] bg-white text-[#4a4f5a] hover:bg-[#faf8f3] hover:text-[#111318]"
                }`}
              >
                {cat.shortName} ({count})
              </button>
            );
          })}
        </div>

        {/* Count Line */}
        <p className="text-xs font-medium text-[#6c7482]">
          Showing <strong className="text-[#141923]">{filteredProducts.length}</strong> of{" "}
          {products.length} catalogue items
        </p>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-lg border border-dashed border-[#d5cfc4] bg-white px-6 py-16 text-center">
          <h2 className="font-heading text-lg font-bold text-[#141923]">
            No matching signage or printing services found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#4a5260]">
            Try clearing your search filters, or submit a custom requirement directly through our quotation form.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={clearFilters}>Reset Filters</Button>
            <Button
              variant="outline"
              onClick={() => router.push("/quote/")}
            >
              Request Custom Service Quote
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
