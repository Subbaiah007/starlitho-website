"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Copy,
  Check,
  ExternalLink,
  User,
  CheckCircle2,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { submitEnquiry } from "@/services/enquiryService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { WhatsAppPreviewButton } from "@/components/contact/WhatsAppPreviewModal";

export function ContactPageClient() {
  const [addressCopied, setAddressCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  // General Enquiry Form
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(businessConfig.address.full);
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      setAddressCopied(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(businessConfig.contact.email.address);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (mobile.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!message.trim()) {
      setError("Please describe your enquiry.");
      return;
    }

    setIsSubmitting(true);
    const submission = await submitEnquiry({
      customerName: name,
      mobile,
      city: "Chennai",
      enquiryType: "General Contact",
      source: "Contact Page Form",
      items: [
        {
          productId: "general-contact",
          productName: subject.trim() || "General Printing / Signage Enquiry",
          quantity: 1,
          unit: "enquiry",
          notes: message.trim(),
        },
      ],
      additionalNotes: message.trim(),
    });

    setResult(submission);
    setName("");
    setMobile("");
    setSubject("");
    setMessage("");
    setIsSubmitting(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="border-b border-[#e2ddd4] pb-8">
        <Badge variant="outline">Maduravoyal, Chennai</Badge>
        <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#141923] sm:text-4xl">
          Contact {businessConfig.officialName}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4a5260] sm:text-base">
          Call or email our print desk during working hours, visit our Maduravoyal workshop, scan our official Google Business QR code, or submit an enquiry below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Verified Details & Google QR */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-xl border border-[#e2ddd4] bg-white p-6 shadow-2xs">
            <h2 className="font-heading text-lg font-bold text-[#141923]">
              Verified Business Information
            </h2>

            <div className="mt-5 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-5 w-5 shrink-0 text-[#0f3d66]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6c7482]">
                    Proprietor
                  </p>
                  <p className="font-semibold text-[#141923]">
                    {businessConfig.proprietor}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#c6922c]" />
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#696e79]">
                    Chennai Plant (All Printing Works)
                  </p>
                  <p className="mt-0.5 leading-relaxed font-medium text-[#111318]">
                    {businessConfig.address.full}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#696e79]">
                    Plus Code: {businessConfig.address.plusCode}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCopyAddress}
                    >
                      {addressCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                          Address Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Address
                        </>
                      )}
                    </Button>
                    <a
                      href={businessConfig.profiles.googleBusiness.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="secondary" size="sm">
                        Get Directions
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Button>
                    </a>
                  </div>
                  <div className="mt-4 rounded-md border border-[#e4ddd0] bg-[#faf8f3] p-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#a8791e]">
                      Sivakasi Plant (Offset Printing)
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#111318]">
                      No.151, North Car Street, Sivakasi - 626 123
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0f3d66]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6c7482]">
                    Telephone
                  </p>
                  <div className="mt-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={businessConfig.contact.primaryPhone.href}
                        className="font-heading text-lg font-extrabold text-[#0f3d66] hover:underline"
                      >
                        {businessConfig.contact.primaryPhone.display}
                      </a>
                      <a href={businessConfig.contact.primaryPhone.href}>
                        <Button size="sm">Call Primary</Button>
                      </a>
                    </div>
                    {businessConfig.contact.secondaryPhone.verified && (
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={businessConfig.contact.secondaryPhone.href}
                          className="font-heading text-lg font-extrabold text-[#0f3d66] hover:underline"
                        >
                          {businessConfig.contact.secondaryPhone.display}
                        </a>
                        <a href={businessConfig.contact.secondaryPhone.href}>
                          <Button variant="outline" size="sm">
                            Call Alternate
                          </Button>
                        </a>
                      </div>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <WhatsAppPreviewButton
                      label={`WhatsApp ${businessConfig.contact.whatsapp.display}`}
                      variant="outline"
                      size="sm"
                    />
                    {businessConfig.contact.whatsapp.verified && (
                      <a
                        href={businessConfig.contact.whatsapp.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="secondary" size="sm">
                          Open WhatsApp Chat
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {businessConfig.contact.email.verified && (
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0f3d66]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6c7482]">
                      Email Address
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <a
                        href={businessConfig.contact.email.href}
                        className="font-semibold text-[#0f3d66] hover:underline"
                      >
                        {businessConfig.contact.email.address}
                      </a>
                      <Button variant="outline" size="sm" onClick={handleCopyEmail}>
                        {emailCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Email
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0f3d66]" />
                <div className="w-full">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6c7482]">
                    Operating Hours
                  </p>
                  <dl className="mt-2 space-y-1 text-xs">
                    {businessConfig.operatingHours.schedule.map((row) => (
                      <div
                        key={row.day}
                        className="flex items-center justify-between border-b border-[#f1ede5] py-1"
                      >
                        <dt className="font-medium text-[#141923]">{row.day}</dt>
                        <dd
                          className={
                            row.open ? "text-[#4a5260]" : "font-semibold text-rose-700"
                          }
                        >
                          {row.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* Local Offline Location + QR Card */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#e2ddd4] bg-white p-6 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-5">
              <div className="rounded-lg border border-[#e2ddd4] bg-white p-3">
                <img
                  src={businessConfig.profiles.googleBusiness.qrImage}
                  alt="Google Business Profile QR code for Star Litho Digital Printing"
                  className="mx-auto aspect-square w-full max-w-[160px]"
                />
              </div>
            </div>
            <div className="space-y-3 sm:col-span-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0f3d66]">
                Google Business Profile
              </p>
              <h3 className="font-heading text-base font-bold text-[#141923]">
                Scan for Directions &amp; Reviews
              </h3>
              <p className="text-xs leading-relaxed text-[#4a5260]">
                Rated {businessConfig.profiles.googleBusiness.rating.toFixed(1)}★ ({businessConfig.profiles.googleBusiness.reviewCount} reviews) on Google Maps. Scan the QR or open directly in Google Maps.
              </p>
              <a
                href={businessConfig.profiles.googleBusiness.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button variant="outline" size="sm">
                  Open Google Profile
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Right: General Enquiry Form */}
        <div className="lg:col-span-6">
          {result ? (
            <div className="rounded-xl border border-emerald-200 bg-white p-8 shadow-xs">
              <div className="flex items-center gap-3 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider">
                    {result.deliveryMode === "google-sheets"
                      ? "Submitted to Google Sheets"
                      : "Enquiry Recorded"}
                  </p>
                  <h2 className="font-heading text-xl font-extrabold text-[#111318]">
                    Reference: {result.record.referenceId}
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#4a4f5a]">
                {result.deliveryMode === "google-sheets"
                  ? "Your enquiry has been logged to Star Litho Digital Printing. Our team will contact you shortly."
                  : "Your enquiry reference has been generated. For immediate assistance, email us or send this enquiry directly via WhatsApp."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`mailto:${businessConfig.contact.email.address}?subject=${encodeURIComponent(`Enquiry ${result.record.referenceId}`)}`}>
                  <Button variant="accent">
                    <Mail className="h-4 w-4" />
                    Email Us Directly
                  </Button>
                </a>
                <WhatsAppPreviewButton
                  items={result.record.items}
                  referenceNumber={result.record.referenceId}
                  customerName={result.record.customerName}
                  label="Send on WhatsApp"
                  variant="outline"
                />
                <Button variant="ghost" onClick={() => setResult(null)}>
                  Send Another Message
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-xl border border-[#e2ddd4] bg-white p-6 shadow-2xs sm:p-8"
            >
              <div>
                <h2 className="font-heading text-xl font-bold text-[#141923]">
                  Send a General Enquiry
                </h2>
                <p className="mt-1 text-sm text-[#4a5260]">
                  Need multiple products with dimensions? Use our{" "}
                  <Link href="/quote/" className="font-semibold text-[#0f3d66] underline">
                    Smart Quotation Form
                  </Link>
                  .
                </p>
              </div>

              {error && (
                <div className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
                  Your Name <span className="text-rose-600">*</span>
                </label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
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
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
                  Subject / Product Interest
                </label>
                <Input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Shop Front LED Board"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141923]">
                  Message / Requirements <span className="text-rose-600">*</span>
                </label>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share approximate size, quantity, or site visit request..."
                />
              </div>

              <Button
                type="submit"
                variant="accent"
                size="lg"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? "Submitting..." : "Submit Enquiry"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
