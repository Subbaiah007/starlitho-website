"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronRight,
  Plus,
  Check,
  FileText,
  Share2,
  Maximize2,
  ExternalLink,
  Phone,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { useQuoteCart } from "@/context/QuoteContext";
import {
  getCategoryById,
  getProductBySlug,
  getRelatedProducts,
} from "@/services/productService";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog } from "@/components/ui/dialog";
import { ProductCard } from "@/components/products/ProductCard";
import { WhatsAppPreviewButton } from "@/components/contact/WhatsAppPreviewModal";

export function ProductDetailClient({ initialProduct }) {
  const router = useRouter();
  const { addItem, updateItem, isInCart } = useQuoteCart();

  const [product, setProduct] = useState(initialProduct);
  const [activeImage, setActiveImage] = useState(
    initialProduct.images?.[0] || "/images/products/3d-acrylic-reverse-led-sign-board.jpg"
  );
  const [zoomOpen, setZoomOpen] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);

  // Quick configuration before adding to quote
  const [quantity, setQuantity] = useState(1);
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [unit, setUnit] = useState(
    initialProduct.defaultDimensionUnit ||
      (initialProduct.requiresDimensions ? "ft" : "pieces")
  );
  const [material, setMaterial] = useState(
    initialProduct.availableMaterials?.[0] || ""
  );

  useEffect(() => {
    const live = getProductBySlug(initialProduct.slug);
    if (live) {
      setProduct(live);
    }
  }, [initialProduct.slug]);

  const category = getCategoryById(product.categoryId);
  const related = getRelatedProducts(product, 3);
  const inCart = isInCart(product.id);

  const customDimensions =
    product.requiresDimensions && width.trim() && height.trim()
      ? `${width.trim()} x ${height.trim()} ${unit}`
      : "";

  const previewItem = {
    productId: product.id,
    productName: product.name,
    quantity,
    unit,
    dimensions: customDimensions || product.dimensions,
    material,
  };

  const handleAddToQuote = () => {
    addItem(product, {
      quantity,
      width: width.trim(),
      height: height.trim(),
      unit,
      dimensions: customDimensions,
      material,
    });
  };

  const handleRequestQuoteNow = () => {
    if (inCart) {
      updateItem(product.id, {
        quantity,
        width: width.trim(),
        height: height.trim(),
        unit,
        dimensions: customDimensions,
        material,
      });
    } else {
      addItem(product, {
        quantity,
        width: width.trim(),
        height: height.trim(),
        unit,
        dimensions: customDimensions,
        material,
      });
    }
    router.push(`/quote/?product=${encodeURIComponent(product.slug)}`);
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} | ${businessConfig.officialName}`,
          text: product.shortDescription,
          url,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setSharedCopied(true);
      setTimeout(() => setSharedCopied(false), 2200);
    } catch {
      setSharedCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-[#4a5260]"
      >
        <Link href="/" className="hover:text-[#0f3d66]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/products/" className="hover:text-[#0f3d66]">
          Products &amp; Services
        </Link>
        {category && (
          <>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href={`/products/?category=${encodeURIComponent(category.id)}`}
              className="hover:text-[#0f3d66]"
            >
              {category.shortName}
            </Link>
          </>
        )}
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#141923]">{product.name}</span>
      </nav>

      {/* Main Split Section */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Image Gallery */}
        <div className="space-y-4 lg:col-span-6">
          <div className="relative overflow-hidden rounded-lg border border-[#e2ddd4] bg-white">
            <img
              src={activeImage}
              alt={product.name}
              className="aspect-[4/3] w-full object-cover"
            />
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Enlarge product image"
              className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-[#141923]/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs hover:bg-[#141923]"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Enlarge
            </button>
          </div>

          {product.images && product.images.length > 1 && (
            <div className="flex flex-wrap gap-3">
              {product.images.map((imgUrl, idx) => (
                <button
                  key={imgUrl + idx}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  className={`overflow-hidden rounded-md border-2 transition-colors ${
                    activeImage === imgUrl
                      ? "border-[#0f3d66]"
                      : "border-[#e2ddd4] hover:border-[#0f3d66]/50"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} preview ${idx + 1}`}
                    className="h-16 w-22 object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <p className="text-xs text-[#696e79]">
            Final fabrication finish, LED colour temperature, and material specifications are confirmed during quotation.
          </p>
        </div>

        {/* Right: Details & Quotation Box */}
        <div className="space-y-6 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{category?.name || product.indiamartCategory}</Badge>
              {product.minOrderQty && (
                <Badge variant="outline" className="font-mono">
                  MOQ: {product.minOrderQty}
                </Badge>
              )}
            </div>
            <h1 className="mt-3 font-heading text-2xl font-extrabold text-[#141923] sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#4a5260]">
              {product.fullDescription}
            </p>
          </div>

          {/* Indicative Price */}
          <div className="rounded-lg border border-[#e2ddd4] bg-white p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6c7482]">
                  Indicative Reference Rate
                </p>
                {typeof product.price === "number" ? (
                  <p className="mt-1 font-heading text-2xl font-extrabold text-[#0f3d66]">
                    {formatINR(product.price)}{" "}
                    <span className="text-sm font-medium text-[#4a5260]">
                      / {product.priceUnit}
                    </span>
                  </p>
                ) : (
                  <p className="mt-1 font-heading text-xl font-bold text-[#0f3d66]">
                    Request a Custom Quote
                  </p>
                )}
              </div>
              <Button variant="outline" size="sm" onClick={handleShare}>
                <Share2 className="h-3.5 w-3.5" />
                {sharedCopied ? "Link Copied" : "Share Product"}
              </Button>
            </div>
            <p className="mt-2 text-xs text-[#6c7482]">
              Final pricing depends on dimensions, material thickness, LED specifications, and installation site conditions.
            </p>
          </div>

          {/* Quick Spec Input for Quote */}
          <div className="space-y-4 rounded-lg border border-[#e2ddd4] bg-white p-5">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[#141923]">
              Configure Your Requirement
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#4a5260]">
                  Quantity
                </label>
                <Input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="font-mono"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#4a5260]">
                  Material Preference
                </label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#d5cfc4] bg-white px-3 text-sm text-[#141923]"
                >
                  {(product.availableMaterials || ["Standard Specification"]).map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {product.requiresDimensions && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#4a5260]">
                  Approximate Dimensions (Optional)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <Input
                    placeholder="Width"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    className="font-mono"
                  />
                  <Input
                    placeholder="Height"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="font-mono"
                  />
                  <select
                    aria-label="Unit"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="h-10 rounded-md border border-[#d5cfc4] bg-white px-2.5 text-sm text-[#141923]"
                  >
                    <option value="ft">Feet (ft)</option>
                    <option value="inches">Inches (in)</option>
                    <option value="mm">Millimetres (mm)</option>
                  </select>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
              <Button
                variant="accent"
                size="lg"
                onClick={handleRequestQuoteNow}
                className="flex-1"
              >
                <FileText className="h-4 w-4" />
                Request Quote Now
              </Button>
              <Button
                variant={inCart ? "secondary" : "default"}
                size="lg"
                onClick={handleAddToQuote}
                className="flex-1"
              >
                {inCart ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" />
                    Update in Quote List
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Add to Quote List
                  </>
                )}
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-[#f1ede5] pt-3">
              <WhatsAppPreviewButton
                items={[previewItem]}
                label="WhatsApp Enquiry Preview"
                variant="outline"
                size="sm"
              />
              {businessConfig.contact.primaryPhone.verified && (
                <a href={businessConfig.contact.primaryPhone.href}>
                  <Button variant="ghost" size="sm">
                    <Phone className="h-3.5 w-3.5" />
                    {businessConfig.contact.primaryPhone.display}
                  </Button>
                </a>
              )}
              {businessConfig.contact.secondaryPhone.verified && (
                <a href={businessConfig.contact.secondaryPhone.href}>
                  <Button variant="ghost" size="sm">
                    <Phone className="h-3.5 w-3.5" />
                    {businessConfig.contact.secondaryPhone.display}
                  </Button>
                </a>
              )}
              {product.sourceUrl && (
                <a
                  href={product.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#6c7482] hover:text-[#0f3d66]"
                >
                  IndiaMART Reference <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Specifications & Applications */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-lg border border-[#e2ddd4] bg-white p-6 lg:col-span-7">
          <h2 className="font-heading text-lg font-bold text-[#141923]">
            Technical Specifications
          </h2>
          <dl className="mt-4 divide-y divide-[#f1ede5]">
            {Object.entries(product.specifications || {}).map(([key, val]) => (
              <div
                key={key}
                className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4"
              >
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#6c7482]">
                  {key}
                </dt>
                <dd className="text-sm font-medium text-[#141923] sm:col-span-2">
                  {val}
                </dd>
              </div>
            ))}
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-[#6c7482]">
                Reference Dimensions
              </dt>
              <dd className="text-sm font-medium text-[#141923] sm:col-span-2">
                {product.dimensions}
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-lg border border-[#e2ddd4] bg-white p-6">
            <h2 className="font-heading text-lg font-bold text-[#141923]">
              Available Materials &amp; Finishes
            </h2>
            <ul className="mt-4 space-y-2">
              {(product.availableMaterials || []).map((mat) => (
                <li
                  key={mat}
                  className="flex items-center gap-2 text-sm text-[#4a5260]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d95d24]" />
                  <span>{mat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#e2ddd4] bg-white p-6">
            <h2 className="font-heading text-lg font-bold text-[#141923]">
              Common Applications
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {(product.applications || []).map((app) => (
                <Badge key={app} variant="secondary">
                  {app}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-[#e2ddd4] pt-12">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-2xl font-extrabold text-[#141923]">
              Related Signage &amp; Printing Services
            </h2>
            <Link
              href="/products/"
              className="text-sm font-semibold text-[#0f3d66] hover:underline"
            >
              View Full Catalogue
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Image Enlargement Dialog */}
      <Dialog
        open={zoomOpen}
        onClose={() => setZoomOpen(false)}
        title={product.name}
        description={category?.name || product.indiamartCategory}
        className="max-w-4xl"
      >
        <img
          src={activeImage}
          alt={product.name}
          className="max-h-[70vh] w-full rounded-md object-contain"
        />
      </Dialog>
    </div>
  );
}
