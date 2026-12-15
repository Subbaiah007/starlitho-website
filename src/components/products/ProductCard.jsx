"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Plus, ArrowRight, FileText } from "lucide-react";
import { useQuoteCart } from "@/context/QuoteContext";
import { getCategoryById } from "@/services/productService";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function ProductCard({ product }) {
  const router = useRouter();
  const { addItem, isInCart } = useQuoteCart();
  const category = getCategoryById(product.categoryId);
  const added = isInCart(product.id);

  const handleRequestQuote = () => {
    if (!added) {
      addItem(product, { quantity: 1 });
    }
    router.push(`/quote/?product=${encodeURIComponent(product.slug)}`);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#e4ddd0] bg-white transition-shadow hover:shadow-md">
      <Link
        href={`/products/${product.slug}/`}
        className="relative block aspect-[4/3] overflow-hidden border-b border-[#e4ddd0] bg-[#f3efe6]"
      >
        <img
          src={product.images?.[0] || "/images/brochure/prod-acp-glow-sign.png"}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 rounded-sm bg-[#111318]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#e5bf65] backdrop-blur-xs">
          {category?.shortName || product.indiamartCategory}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-base font-bold leading-snug text-[#111318]">
          <Link href={`/products/${product.slug}/`} className="hover:text-[#a8791e]">
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#4a4f5a]">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#f3efe6] pt-3">
          <div>
            {typeof product.price === "number" ? (
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-base font-extrabold text-[#111318]">
                  {formatINR(product.price)}
                </span>
                <span className="text-xs text-[#696e79]">
                  / {product.priceUnit}
                </span>
              </div>
            ) : (
              <span className="text-xs font-semibold text-[#a8791e]">
                Request a Custom Quote
              </span>
            )}
          </div>
          {product.minOrderQty && (
            <Badge variant="outline" className="font-mono text-[11px]">
              MOQ: {product.minOrderQty}
            </Badge>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link href={`/products/${product.slug}/`} className="w-full">
            <Button variant="outline" size="sm" className="w-full">
              View Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
          <Button
            variant={added ? "secondary" : "default"}
            size="sm"
            onClick={() => addItem(product, { quantity: 1 })}
            className="w-full"
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700" />
                In Quote List
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Add to Quote
              </>
            )}
          </Button>
        </div>
        <Button
          variant="accent"
          size="sm"
          onClick={handleRequestQuote}
          className="mt-2 w-full"
        >
          <FileText className="h-3.5 w-3.5" />
          Request Quote
        </Button>
      </div>
    </article>
  );
}
