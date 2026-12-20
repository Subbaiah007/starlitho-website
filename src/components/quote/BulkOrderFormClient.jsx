"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Mail, Search } from "lucide-react";
import { businessConfig } from "@/config/business";
import { productCategories } from "@/data/categories";
import { getAllProducts } from "@/services/productService";
import { submitEnquiry } from "@/services/enquiryService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function BulkOrderFormClient() {
  const allProducts = useMemo(() => getAllProducts(), []);
  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [city, setCity] = useState("Chennai");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [productSearch, setProductSearch] = useState("");
  const [estimatedQuantity, setEstimatedQuantity] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [requirements, setRequirements] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const toggleCategory = (name) => {
    setSelectedCategories((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  const toggleBulkProduct = (name) => {
    setSelectedProducts((prev) =>
      prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]
    );
  };

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return allProducts;
    return allProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.indiamartCategory || "").toLowerCase().includes(q)
    );
  }, [allProducts, productSearch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError("");

    if (!companyName.trim() || !contactPerson.trim()) {
      setError("Please enter both company name and contact person.");
      return;
    }
    if (contactNumber.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit contact number.");
      return;
    }
    if (selectedCategories.length === 0 && selectedProducts.length === 0) {
      setError("Please select at least one signage category or bulk product.");
      return;
    }

    setIsSubmitting(true);
    const bulkItems = [
      ...selectedProducts.map((prodName, idx) => ({
        productId: `bulk-prod-${idx}`,
        productName: prodName,
        quantity: 1,
        unit: "bulk project",
        dimensions: estimatedQuantity || "Bulk / Multi-site",
        material: "As per product specification",
        notes: requirements,
      })),
      ...selectedCategories.map((cat, idx) => ({
        productId: `bulk-cat-${idx}`,
        productName: cat,
        quantity: 1,
        unit: "bulk project",
        dimensions: estimatedQuantity || "Bulk / Multi-site",
        material: "As per corporate specification",
        notes: requirements,
      })),
    ];

    const result = await submitEnquiry({
      customerName: contactPerson,
      companyName,
      mobile: contactNumber,
      city,
      preferredContact: "Phone Call",
      enquiryType: "Corporate / Bulk Order",
      source: "Corporate Bulk Order Form",
      artworkStatus: "Need Design Assistance",
      targetDate,
      items: bulkItems,
      additionalNotes: `Estimated Quantities: ${
        estimatedQuantity || "To be discussed"
      }. ${requirements}`.trim(),
    });

    setSubmitted(result);
    setIsSubmitting(false);
  };

  if (submitted) {
    const { record, deliveryMode } = submitted;
    return (
      <div className="rounded-xl border border-emerald-200 bg-white p-8 shadow-xs">
        <div className="flex items-center gap-3 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider">
              {deliveryMode === "google-sheets"
                ? "Corporate Enquiry Submitted"
                : "Corporate Enquiry Recorded"}
            </p>
            <h3 className="font-heading text-xl font-extrabold text-[#111318]">
              Reference: {record.referenceId}
            </h3>
          </div>
        </div>
        <p className="mt-4 text-sm text-[#4a4f5a]">
          {deliveryMode === "google-sheets"
            ? "Your corporate bulk order enquiry has been recorded for Star Litho Digital Printing."
            : "Your corporate enquiry reference has been generated. Click below to send it directly to our corporate desk via email."}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${businessConfig.contact.email.address}?subject=${encodeURIComponent(
              `Corporate Enquiry ${record.referenceId} - ${record.companyName}`
            )}`}
          >
            <Button variant="accent">
              <Mail className="h-4 w-4" />
              Email {businessConfig.contact.email.address}
            </Button>
          </a>
          <Button variant="outline" onClick={() => setSubmitted(null)}>
            Submit Another Bulk Enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-[#e2ddd4] bg-white p-6 shadow-xs sm:p-8"
    >
      <div>
        <h2 className="font-heading text-xl font-bold text-[#141923]">
          Corporate &amp; Bulk Enquiry Form
        </h2>
        <p className="mt-1 text-sm text-[#4a5260]">
          Share your rollout scope, branch count, or estimated square footage.
        </p>
      </div>

      {error && (
        <div className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
            Company / Organisation Name <span className="text-rose-600">*</span>
          </label>
          <Input
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g., Horizon Retail Pvt Ltd"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
            Contact Person <span className="text-rose-600">*</span>
          </label>
          <Input
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            placeholder="Full name"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
            Contact Number <span className="text-rose-600">*</span>
          </label>
          <Input
            type="tel"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            placeholder="10-digit phone number"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
            City / Rollout Region
          </label>
          <Input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g., Chennai & Tamil Nadu"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-[#141923]">
          Required Printing / Signage Categories <span className="text-rose-600">*</span>
        </label>
        <p className="mb-2 text-[11px] text-[#696e79]">
          Select at least one category or bulk board product below.
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {productCategories.map((cat) => {
            const active = selectedCategories.includes(cat.name);
            return (
              <label
                key={cat.id}
                className={`flex cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2.5 text-xs font-semibold ${
                  active
                    ? "border-[#0f3d66] bg-[#0f3d66]/5 text-[#0f3d66]"
                    : "border-[#e2ddd4] bg-[#faf8f4] text-[#4a5260]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggleCategory(cat.name)}
                  className="h-4 w-4 accent-[#0f3d66]"
                />
                <span>{cat.name}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <label className="block text-xs font-semibold text-[#141923]">
            Specific Products ({allProducts.length} available)
          </label>
          {selectedProducts.length > 0 && (
            <span className="text-[11px] font-semibold text-[#0f3d66]">
              {selectedProducts.length} selected
            </span>
          )}
        </div>
        <div className="relative mb-2">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#696e79]" />
          <Input
            value={productSearch}
            onChange={(e) => setProductSearch(e.target.value)}
            placeholder="Search products (e.g., SS 304, ACP Routing, Backlight Fabric, Non-Lit...)"
            className="h-9 pl-8 text-xs"
          />
        </div>
        <div className="max-h-56 overflow-y-auto rounded-md border border-[#e2ddd4] bg-[#faf8f4] p-2">
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {filteredProducts.map((item) => {
              const active = selectedProducts.includes(item.name);
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-center gap-2 rounded-md border px-2.5 py-2 text-xs font-medium ${
                    active
                      ? "border-[#0f3d66] bg-[#0f3d66]/10 font-semibold text-[#0f3d66]"
                      : "border-[#e2ddd4] bg-white text-[#4a5260] hover:bg-[#f3efe6]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => toggleBulkProduct(item.name)}
                    className="h-3.5 w-3.5 shrink-0 accent-[#0f3d66]"
                  />
                  <span className="leading-snug">{item.name}</span>
                </label>
              );
            })}
            {filteredProducts.length === 0 && (
              <p className="col-span-full py-4 text-center text-xs text-[#696e79]">
                No products match &ldquo;{productSearch}&rdquo;.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
            Estimated Quantities / Total Sq. Ft.
          </label>
          <Input
            value={estimatedQuantity}
            onChange={(e) => setEstimatedQuantity(e.target.value)}
            placeholder="e.g., 15 outlets or 500 sq ft"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
            Expected Completion Date
          </label>
          <Input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
          Project Requirements &amp; Site Notes
        </label>
        <Textarea
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Describe store locations, installation expectations, material specs, or GST billing requirements..."
        />
      </div>

      <Button
        type="submit"
        variant="accent"
        size="lg"
        disabled={isSubmitting}
        className="w-full sm:w-auto"
      >
        {isSubmitting ? "Submitting..." : "Submit Corporate Enquiry"}
      </Button>
    </form>
  );
}
