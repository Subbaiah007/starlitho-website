"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ClipboardList,
  Menu,
  X,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { siteConfig } from "@/config/site";
import { useQuoteCart } from "@/context/QuoteContext";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/button";
import { QuoteCartDrawer } from "@/components/layout/QuoteCartDrawer";

export function SiteHeader() {
  const pathname = usePathname();
  const { itemCount, hydrated, feedback } = useQuoteCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#e2ddd4] bg-white/95 backdrop-blur-sm">
        {/* Compact Verified Info Bar */}
        <div className="border-b border-[#c6922c]/25 bg-[#0d0f13] text-xs text-slate-200">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#c6922c]" />
                <span>{businessConfig.address.compact}</span>
              </span>
              {businessConfig.contact.primaryPhone.verified && (
                <div className="inline-flex flex-wrap items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#c6922c]" />
                  <a
                    href={businessConfig.contact.primaryPhone.href}
                    className="font-medium text-white hover:text-[#e5bf65]"
                  >
                    {businessConfig.contact.primaryPhone.display}
                  </a>
                  {businessConfig.contact.secondaryPhone.verified && (
                    <>
                      <span className="text-slate-500">/</span>
                      <a
                        href={businessConfig.contact.secondaryPhone.href}
                        className="font-medium text-white hover:text-[#e5bf65]"
                      >
                        {businessConfig.contact.secondaryPhone.display}
                      </a>
                    </>
                  )}
                </div>
              )}
              {businessConfig.contact.email.verified && (
                <a
                  href={businessConfig.contact.email.href}
                  className="hidden items-center gap-1.5 font-medium text-slate-200 hover:text-white sm:inline-flex"
                >
                  <Mail className="h-3.5 w-3.5 text-[#c6922c]" />
                  <span>{businessConfig.contact.email.address}</span>
                </a>
              )}
            </div>

            <div className="hidden items-center gap-1.5 text-slate-300 lg:inline-flex">
              <Clock className="h-3.5 w-3.5 text-[#c6922c]" />
              <span>{businessConfig.operatingHours.summary}</span>
            </div>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {siteConfig.navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href.replace(/\/$/, ""));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                    active
                      ? "bg-[#f1ede5] font-semibold text-[#111318]"
                      : "text-[#4a5260] hover:bg-[#faf8f4] hover:text-[#111318]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open quotation list (${hydrated ? itemCount : 0} items)`}
              className="relative inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[#d5cfc4] bg-white px-3 text-sm font-semibold text-[#111318] hover:bg-[#faf8f4]"
            >
              <ClipboardList className="h-4 w-4 text-[#0f3d66]" />
              <span className="hidden sm:inline">Quote List</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#111318] px-1.5 font-mono text-[11px] font-bold text-[#e5bf65]">
                {hydrated ? itemCount : 0}
              </span>
            </button>

            <Link href="/quote/" className="hidden sm:inline-flex">
              <Button variant="accent">Request a Quote</Button>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#d5cfc4] bg-white text-[#141923] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#e2ddd4] bg-white px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col space-y-1">
              {siteConfig.navigation.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href.replace(/\/$/, ""));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                      active
                        ? "bg-[#f1ede5] font-semibold text-[#0f3d66]"
                        : "text-[#141923] hover:bg-[#faf8f4]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3">
                <Link
                  href="/quote/"
                  onClick={() => setMobileOpen(false)}
                  className="block"
                >
                  <Button variant="accent" className="w-full">
                    Request a Quote
                  </Button>
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Cart Feedback Toast */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-20 z-50 flex items-center gap-3 rounded-lg border border-[#0f3d66]/20 bg-[#141923] px-4 py-3 text-sm font-medium text-white shadow-lg md:bottom-6"
        >
          <span>{feedback.message}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="font-semibold text-[#f59e0b] underline-offset-2 hover:underline"
          >
            View List
          </button>
        </div>
      )}

      <QuoteCartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
