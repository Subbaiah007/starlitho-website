"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  ChevronRight,
  ChevronLeft,
  Plus,
  Trash2,
  Copy,
  CheckCircle2,
  AlertCircle,
  Mail,
  FileSpreadsheet,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { useQuoteCart } from "@/context/QuoteContext";
import { getAllProducts } from "@/services/productService";
import { submitEnquiry } from "@/services/enquiryService";
import { buildWhatsAppMessage } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { WhatsAppPreviewButton } from "@/components/contact/WhatsAppPreviewModal";

const STEPS = [
  { number: 1, title: "Select Services" },
  { number: 2, title: "Specifications" },
  { number: 3, title: "Contact Details" },
  { number: 4, title: "Review & Submit" },
];

export function QuoteWorkflowClient() {
  const searchParams = useSearchParams();
  const { items: cartItems, clearCart, hydrated } = useQuoteCart();

  const [step, setStep] = useState(1);
  const [catalogue, setCatalogue] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [customTitle, setCustomTitle] = useState("");
  const [serviceSearch, setServiceSearch] = useState("");
  const [initialized, setInitialized] = useState(false);

  // Step 2: Shared requirements
  const [artworkStatus, setArtworkStatus] = useState("Need Design Assistance");
  const [targetDate, setTargetDate] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");

  // Step 3: Customer details
  const [customerName, setCustomerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Chennai");
  const [preferredContact, setPreferredContact] = useState("Phone Call");

  // Step 4: Submission state
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState(null);
  const [summaryCopied, setSummaryCopied] = useState(false);

  useEffect(() => {
    setCatalogue(getAllProducts());
  }, []);

  useEffect(() => {
    if (!hydrated || initialized || catalogue.length === 0) return;
    const productSlug = searchParams.get("product");
    if (cartItems.length > 0) {
      setSelectedItems(cartItems.map((entry) => ({ ...entry })));
    } else if (productSlug) {
      const match = catalogue.find((p) => p.slug === productSlug);
      if (match) {
        setSelectedItems([
          {
            productId: match.id,
            slug: match.slug,
            productName: match.name,
            quantity: 1,
            unit: match.defaultDimensionUnit || (match.requiresDimensions ? "ft" : "pieces"),
            requiresDimensions: Boolean(match.requiresDimensions),
            width: "",
            height: "",
            dimensions: "",
            material: match.availableMaterials?.[0] || "",
            notes: "",
          },
        ]);
      }
    }
    setInitialized(true);
  }, [hydrated, initialized, catalogue, cartItems, searchParams]);

  const toggleProduct = (product) => {
    setSelectedItems((prev) => {
      const exists = prev.some((i) => i.productId === product.id);
      if (exists) {
        return prev.filter((i) => i.productId !== product.id);
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          productName: product.name,
          quantity: 1,
          unit:
            product.defaultDimensionUnit ||
            (product.requiresDimensions ? "ft" : "pieces"),
          requiresDimensions: Boolean(product.requiresDimensions),
          width: "",
          height: "",
          dimensions: "",
          material: product.availableMaterials?.[0] || "",
          notes: "",
        },
      ];
    });
    setErrors((e) => ({ ...e, items: undefined }));
  };

  const addCustomService = () => {
    const label = customTitle.trim();
    if (!label) return;
    const customId = `custom-${Date.now()}`;
    setSelectedItems((prev) => [
      ...prev,
      {
        productId: customId,
        slug: "",
        productName: label,
        quantity: 1,
        unit: "ft",
        requiresDimensions: true,
        width: "",
        height: "",
        dimensions: "",
        material: "To be discussed",
        notes: "",
        isCustom: true,
      },
    ]);
    setCustomTitle("");
    setErrors((e) => ({ ...e, items: undefined }));
  };

  const updateSelectedItem = (productId, patch) => {
    setSelectedItems((prev) =>
      prev.map((item) => {
        if (item.productId !== productId) return item;
        const merged = { ...item, ...patch };
        if ("width" in patch || "height" in patch || "unit" in patch) {
          const w = merged.width?.toString().trim();
          const h = merged.height?.toString().trim();
          merged.dimensions = w && h ? `${w} x ${h} ${merged.unit || "ft"}` : "";
        }
        return merged;
      })
    );
  };

  const removeSelectedItem = (productId) => {
    setSelectedItems((prev) => prev.filter((i) => i.productId !== productId));
  };

  const validateStep = (targetStep) => {
    const nextErrors = {};
    if (targetStep === 1 && selectedItems.length === 0) {
      nextErrors.items =
        "Please select at least one printing or signage service, or add a custom requirement.";
    }
    if (targetStep === 3) {
      if (!customerName.trim()) {
        nextErrors.customerName = "Please enter your name.";
      }
      const digits = mobile.replace(/\D/g, "");
      if (digits.length < 10) {
        nextErrors.mobile = "Please enter a valid 10-digit mobile or phone number.";
      }
      if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        nextErrors.email = "Please enter a valid email address or leave blank.";
      }
      if (!city.trim()) {
        nextErrors.city = "Please enter your city or installation area.";
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(4, s + 1));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < 4 || isSubmitting) return;
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    if (!validateStep(3)) {
      setStep(3);
      return;
    }

    setIsSubmitting(true);

    const enquirySource =
      cartItems.length > 0
        ? "Quotation Cart"
        : searchParams.get("product")
        ? "Product Detail Page"
        : "Direct Quote Form";

    const enquiryType =
      selectedItems.length > 1 ? "Multi-Product Quote" : "Product Enquiry";

    const submission = await submitEnquiry({
      customerName,
      companyName,
      mobile,
      email,
      city,
      preferredContact,
      enquiryType,
      source: enquirySource,
      artworkStatus,
      targetDate,
      items: selectedItems,
      additionalNotes,
    });

    clearCart();
    setSubmittedResult(submission);
    setIsSubmitting(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const copyConfirmationSummary = async () => {
    if (!submittedResult) return;
    const { record } = submittedResult;
    const text = buildWhatsAppMessage({
      items: record.items,
      referenceNumber: record.referenceId,
      customerName: record.customerName,
      city: record.city,
      additionalRequirements: record.additionalNotes,
    });
    try {
      await navigator.clipboard.writeText(text);
      setSummaryCopied(true);
      setTimeout(() => setSummaryCopied(false), 2200);
    } catch {
      setSummaryCopied(false);
    }
  };

  if (submittedResult) {
    const { record, deliveryMode } = submittedResult;
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 className="h-8 w-8 shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider">
                {deliveryMode === "google-sheets"
                  ? "Submitted to Google Sheets"
                  : "Quotation Request Prepared"}
              </p>
              <h1 className="font-heading text-2xl font-extrabold text-[#111318]">
                Quotation Request Saved
              </h1>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-[#e4ddd0] bg-[#faf8f3] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#696e79]">
              Enquiry Reference Number
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#111318]">
              {record.referenceId}
            </p>
            <p className="mt-2 flex items-start gap-2 text-xs text-[#4a4f5a]">
              <FileSpreadsheet className="mt-0.5 h-4 w-4 shrink-0 text-[#a8791e]" />
              <span>
                {deliveryMode === "google-sheets"
                  ? "Your quotation details have been recorded for our Chennai & Sivakasi production desk."
                  : "Your quotation summary is ready below. Send it directly via WhatsApp or Email to receive a tailored estimate from our team."}
              </span>
            </p>
          </div>

          <div className="mt-6 space-y-3 text-sm">
            <h2 className="font-heading text-base font-bold text-[#141923]">
              Submitted Items ({record.items.length})
            </h2>
            <ul className="divide-y divide-[#f1ede5] rounded-lg border border-[#e2ddd4] bg-white">
              {record.items.map((item, idx) => (
                <li key={idx} className="p-3.5">
                  <p className="font-semibold text-[#141923]">{item.productName}</p>
                  <p className="mt-0.5 text-xs text-[#4a5260]">
                    Qty: {item.quantity} {item.unit}
                    {item.dimensions ? ` • Dimensions: ${item.dimensions}` : ""}
                    {item.material ? ` • Material: ${item.material}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={copyConfirmationSummary}>
              {summaryCopied ? (
                <>
                  <Check className="h-4 w-4" />
                  Summary Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Enquiry Summary
                </>
              )}
            </Button>
            <WhatsAppPreviewButton
              items={record.items}
              referenceNumber={record.referenceId}
              customerName={record.customerName}
              city={record.city}
              additionalRequirements={record.additionalNotes}
              label="Preview WhatsApp Message"
              variant="outline"
            />
            <a
              href={`mailto:${businessConfig.contact.email.address}?subject=${encodeURIComponent(
                `Quotation Request ${record.referenceId} - ${record.customerName}`
              )}&body=${encodeURIComponent(
                buildWhatsAppMessage({
                  items: record.items,
                  referenceNumber: record.referenceId,
                  customerName: record.customerName,
                  city: record.city,
                  additionalRequirements: record.additionalNotes,
                })
              )}`}
            >
              <Button variant="accent">
                <Mail className="h-4 w-4" />
                Send via Email App
              </Button>
            </a>
          </div>
        </div>
      </div>
    );
  }

  const filteredCatalogue = catalogue.filter((item) => {
    const q = serviceSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.indiamartCategory.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="border-b border-[#e2ddd4] pb-6">
        <Badge variant="outline">Smart Multi-Product Quotation</Badge>
        <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#141923]">
          Request a Quotation
        </h1>
        <p className="mt-2 text-sm text-[#4a5260]">
          Select one or multiple signage and printing services, specify dimensions where applicable, and submit your enquiry.
        </p>
      </div>

      {/* Stepper Indicator */}
      <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {STEPS.map((s) => {
          const active = step === s.number;
          const completed = step > s.number;
          return (
            <li
              key={s.number}
              className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-3 text-xs font-semibold ${
                active
                  ? "border-[#0f3d66] bg-[#0f3d66] text-white"
                  : completed
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-[#e2ddd4] bg-white text-[#6c7482]"
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs ${
                  active
                    ? "bg-white text-[#0f3d66]"
                    : completed
                    ? "bg-emerald-600 text-white"
                    : "bg-[#f1ede5] text-[#4a5260]"
                }`}
              >
                {completed ? <Check className="h-3.5 w-3.5" /> : s.number}
              </span>
              <span>{s.title}</span>
            </li>
          );
        })}
      </ol>

      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-xl border border-[#e2ddd4] bg-white p-6 shadow-xs sm:p-8"
      >
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#141923]">
                Step 1 — Select Printing or Signage Services
              </h2>
              <p className="mt-1 text-sm text-[#4a5260]">
                Items from your Quote List are pre-selected. You can add more services or enter a custom printing requirement below.
              </p>
            </div>

            {errors.items && (
              <div className="flex items-center gap-2 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errors.items}</span>
              </div>
            )}

            {selectedItems.length > 0 && (
              <div className="rounded-lg border border-[#e2ddd4] bg-[#faf8f4] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0f3d66]">
                  Selected Services ({selectedItems.length})
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedItems.map((item) => (
                    <span
                      key={item.productId}
                      className="inline-flex items-center gap-2 rounded-md border border-[#d5cfc4] bg-white px-3 py-1.5 text-xs font-semibold text-[#141923]"
                    >
                      <span>{item.productName}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${item.productName}`}
                        onClick={() => removeSelectedItem(item.productId)}
                        className="text-[#6c7482] hover:text-rose-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-lg border border-[#e2ddd4] p-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4a5260]">
                Need something custom or general printing?
              </label>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <Input
                  placeholder="e.g., Shop inauguration banner & standees"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                />
                <Button type="button" variant="secondary" onClick={addCustomService}>
                  <Plus className="h-4 w-4" />
                  Add Custom Requirement
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <Input
                type="search"
                placeholder="Filter catalogue services (e.g., acrylic, glow, ACP, vinyl)..."
                value={serviceSearch}
                onChange={(e) => setServiceSearch(e.target.value)}
              />
              <div className="grid max-h-80 grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
                {filteredCatalogue.map((product) => {
                  const checked = selectedItems.some(
                    (i) => i.productId === product.id
                  );
                  return (
                    <label
                      key={product.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                        checked
                          ? "border-[#0f3d66] bg-[#0f3d66]/5"
                          : "border-[#e2ddd4] bg-white hover:bg-[#faf8f4]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleProduct(product)}
                        className="mt-1 h-4 w-4 accent-[#0f3d66]"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#141923]">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#6c7482]">
                          {product.indiamartCategory}
                          {product.minOrderQty ? ` • MOQ: ${product.minOrderQty}` : ""}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#141923]">
                Step 2 — Printing &amp; Sizing Requirements
              </h2>
              <p className="mt-1 text-sm text-[#4a5260]">
                Provide approximate quantities and dimensions where applicable. Leave dimensions blank if you need a site visit for measurements.
              </p>
            </div>

            <div className="space-y-4">
              {selectedItems.map((item) => (
                <div
                  key={item.productId}
                  className="rounded-lg border border-[#e2ddd4] bg-[#faf8f4] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-sm font-bold text-[#141923]">
                      {item.productName}
                    </h3>
                    <button
                      type="button"
                      onClick={() => removeSelectedItem(item.productId)}
                      className="text-xs font-semibold text-rose-700 hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#4a5260]">
                        Quantity
                      </label>
                      <Input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) =>
                          updateSelectedItem(item.productId, {
                            quantity: Math.max(1, Number(e.target.value) || 1),
                          })
                        }
                      />
                    </div>

                    {item.requiresDimensions ? (
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-semibold text-[#4a5260]">
                          Width × Height &amp; Unit
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          <Input
                            placeholder="Width"
                            value={item.width || ""}
                            onChange={(e) =>
                              updateSelectedItem(item.productId, {
                                width: e.target.value,
                              })
                            }
                          />
                          <Input
                            placeholder="Height"
                            value={item.height || ""}
                            onChange={(e) =>
                              updateSelectedItem(item.productId, {
                                height: e.target.value,
                              })
                            }
                          />
                          <select
                            value={item.unit || "ft"}
                            onChange={(e) =>
                              updateSelectedItem(item.productId, {
                                unit: e.target.value,
                              })
                            }
                            className="h-10 rounded-md border border-[#d5cfc4] bg-white px-2.5 text-sm"
                          >
                            <option value="ft">Feet (ft)</option>
                            <option value="inches">Inches (in)</option>
                            <option value="mm">mm</option>
                          </select>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#4a5260]">
                          Unit
                        </label>
                        <select
                          value={item.unit || "pieces"}
                          onChange={(e) =>
                            updateSelectedItem(item.productId, {
                              unit: e.target.value,
                            })
                          }
                          className="h-10 w-full rounded-md border border-[#d5cfc4] bg-white px-3 text-sm"
                        >
                          <option value="pieces">Pieces</option>
                          <option value="sets">Sets</option>
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#4a5260]">
                        Material / Finish Preference
                      </label>
                      <Input
                        value={item.material || ""}
                        onChange={(e) =>
                          updateSelectedItem(item.productId, {
                            material: e.target.value,
                          })
                        }
                        placeholder="e.g., 3mm ACP + Warm White LED"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#4a5260]">
                        Item-Specific Instructions
                      </label>
                      <Input
                        value={item.notes || ""}
                        onChange={(e) =>
                          updateSelectedItem(item.productId, {
                            notes: e.target.value,
                          })
                        }
                        placeholder="e.g., Wall mounting on 1st floor fascia"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-[#e2ddd4] pt-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#4a5260]">
                  Artwork / Design Readiness
                </label>
                <select
                  value={artworkStatus}
                  onChange={(e) => setArtworkStatus(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#d5cfc4] bg-white px-3 text-sm"
                >
                  <option value="Artwork Ready (PDF/CDR)">
                    Artwork Ready (PDF / CDR / AI)
                  </option>
                  <option value="Need Design Assistance">
                    Need Design &amp; Layout Assistance
                  </option>
                  <option value="Have Logo Only">
                    Have Logo Only — Need Board Layout
                  </option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#4a5260]">
                  Preferred Completion Date (Optional)
                </label>
                <Input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#4a5260]">
                Additional Instructions
              </label>
              <Textarea
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="Share site location details, mounting height, or installation timing preferences..."
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#141923]">
                Step 3 — Customer &amp; Contact Information
              </h2>
              <p className="mt-1 text-sm text-[#4a5260]">
                Enter your contact details so the Star Litho team can follow up with your quotation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
                  Your Name <span className="text-rose-600">*</span>
                </label>
                <Input
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full name"
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs text-rose-700">{errors.customerName}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
                  Company / Shop Name (Optional)
                </label>
                <Input
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Business or organisation name"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
                  Mobile Number <span className="text-rose-600">*</span>
                </label>
                <Input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10-digit mobile number"
                />
                {errors.mobile && (
                  <p className="mt-1 text-xs text-rose-700">{errors.mobile}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
                  Email Address (Optional)
                </label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-700">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
                  City / Installation Area <span className="text-rose-600">*</span>
                </label>
                <Input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Maduravoyal, Chennai"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-rose-700">{errors.city}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
                  Preferred Contact Method
                </label>
                <select
                  value={preferredContact}
                  onChange={(e) => setPreferredContact(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#d5cfc4] bg-white px-3 text-sm"
                >
                  <option value="Phone Call">Phone Call</option>
                  <option value="WhatsApp (When Confirmed)">WhatsApp Message</option>
                  <option value="Email">Email</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#141923]">
                Step 4 — Review &amp; Submit Quotation Request
              </h2>
              <p className="mt-1 text-sm text-[#4a5260]">
                Verify your selected items and contact details before submitting your enquiry.
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-[#e2ddd4] bg-[#faf8f4] p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-sm font-bold text-[#141923]">
                    Requested Services ({selectedItems.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs font-semibold text-[#0f3d66] hover:underline"
                  >
                    Edit Specs
                  </button>
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  {selectedItems.map((item) => (
                    <li
                      key={item.productId}
                      className="rounded border border-[#e2ddd4] bg-white p-3"
                    >
                      <p className="font-semibold text-[#141923]">{item.productName}</p>
                      <p className="mt-0.5 text-xs text-[#4a5260]">
                        Qty: {item.quantity} {item.unit}
                        {item.dimensions ? ` • Size: ${item.dimensions}` : ""}
                        {item.material ? ` • Material: ${item.material}` : ""}
                      </p>
                      {item.notes && (
                        <p className="mt-1 text-xs text-[#6c7482]">Note: {item.notes}</p>
                      )}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-[#4a5260] sm:grid-cols-2">
                  <p>
                    <strong>Artwork:</strong> {artworkStatus}
                  </p>
                  <p>
                    <strong>Target Date:</strong> {targetDate || "Flexible"}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-[#e2ddd4] bg-[#faf8f4] p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-sm font-bold text-[#141923]">
                    Contact Details
                  </h3>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs font-semibold text-[#0f3d66] hover:underline"
                  >
                    Edit Contact
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-1 gap-1.5 text-sm text-[#4a5260] sm:grid-cols-2">
                  <p>
                    <strong className="text-[#141923]">Name:</strong> {customerName}
                  </p>
                  <p>
                    <strong className="text-[#141923]">Company:</strong>{" "}
                    {companyName || "Individual"}
                  </p>
                  <p>
                    <strong className="text-[#141923]">Mobile:</strong> {mobile}
                  </p>
                  <p>
                    <strong className="text-[#141923]">City:</strong> {city}
                  </p>
                  <p>
                    <strong className="text-[#141923]">Preferred Contact:</strong>{" "}
                    {preferredContact}
                  </p>
                  {email && (
                    <p>
                      <strong className="text-[#141923]">Email:</strong> {email}
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-lg border border-[#e4ddd0] bg-[#faf8f3] p-4 text-xs text-[#4a4f5a]">
                {businessConfig.googleSheets?.webhookUrl
                  ? "Your quotation request will be recorded directly for Star Litho Digital Printing."
                  : "Once submitted, you will receive a quotation reference number along with one-click WhatsApp and Email options to share your specifications with Star Litho."}
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between border-t border-[#e2ddd4] pt-6">
          {step > 1 ? (
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous Step
            </Button>
          ) : (
            <Link href="/products/">
              <Button type="button" variant="ghost">
                Back to Catalogue
              </Button>
            </Link>
          )}

          {step < 4 ? (
            <Button key="next-step-btn" type="button" onClick={handleNext}>
              Continue
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              key="submit-quote-btn"
              type="submit"
              variant="accent"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Quotation Request"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
