import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ExternalLink, ShieldCheck } from "lucide-react";
import { businessConfig } from "@/config/business";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#c6922c]/30 bg-[#0d0f13] pb-20 text-slate-300 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo dark />
            <p className="text-sm leading-relaxed text-slate-300">
              {businessConfig.subheadline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-md border border-[#c6922c]/40 bg-[#171a21] px-3 py-1.5 text-xs text-[#e5bf65]">
              <ShieldCheck className="h-4 w-4 text-[#c6922c]" />
              <span>GST: {businessConfig.gstNumber} • Est. {businessConfig.establishedYear}</span>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#e5bf65]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.footerLinks.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#e5bf65]">
              Quotation &amp; Info
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.footerLinks.solutions.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-md border border-slate-800 bg-[#14171d] p-3 text-xs">
              <p className="font-semibold text-[#e5bf65]">Offset Plant — Sivakasi</p>
              <p className="mt-1 text-slate-300">
                No.151, North Car Street, Sivakasi - 626 123
              </p>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#e5bf65]">
              Chennai Plant &amp; Contact
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c6922c]" />
                <span>{businessConfig.address.full}</span>
              </div>
              {businessConfig.contact.primaryPhone.verified && (
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#c6922c]" />
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <a
                      href={businessConfig.contact.primaryPhone.href}
                      className="font-semibold text-white hover:text-[#e5bf65]"
                    >
                      {businessConfig.contact.primaryPhone.display}
                    </a>
                    {businessConfig.contact.secondaryPhone.verified && (
                      <>
                        <span className="text-slate-500">/</span>
                        <a
                          href={businessConfig.contact.secondaryPhone.href}
                          className="font-semibold text-white hover:text-[#e5bf65]"
                        >
                          {businessConfig.contact.secondaryPhone.display}
                        </a>
                      </>
                    )}
                  </div>
                </div>
              )}
              {businessConfig.contact.whatsapp.verified && (
                <div className="flex items-center gap-2.5">
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                  <a
                    href={businessConfig.contact.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-emerald-300 hover:text-emerald-200"
                  >
                    WhatsApp: {businessConfig.contact.whatsapp.display}
                  </a>
                </div>
              )}
              {businessConfig.contact.email.verified && (
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#c6922c]" />
                  <a
                    href={businessConfig.contact.email.href}
                    className="font-medium text-slate-200 hover:text-white"
                  >
                    {businessConfig.contact.email.address}
                  </a>
                </div>
              )}
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#c6922c]" />
                <div className="space-y-0.5 text-xs text-slate-300">
                  <p>Mon–Fri: 10:00 AM – 8:00 PM</p>
                  <p>Saturday: 10:00 AM – 3:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-1 text-xs">
                <a
                  href={businessConfig.profiles.googleBusiness.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-200 underline-offset-2 hover:text-white hover:underline"
                >
                  Google Profile <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={businessConfig.profiles.indiamart.catalogueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-200 underline-offset-2 hover:text-white hover:underline"
                >
                  IndiaMART Store <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {businessConfig.officialName}. All rights reserved.
          </p>
          <p className="max-w-xl text-slate-400">
            {siteConfig.footerTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
