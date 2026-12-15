import Link from "next/link";
import { businessConfig } from "@/config/business";

/**
 * Official Brand Mark & Wordmark for Star Litho Digital Printing.
 * Uses the client's gold foil SL crest and STAR LITHO identity.
 */
export function BrandLogo({ dark = false, compact = false, href = "/" }) {
  const titleColor = dark ? "text-[#e5bf65]" : "text-[#111318]";
  const subColor = dark ? "text-slate-300" : "text-[#575043]";

  const content = (
    <span className="inline-flex items-center gap-3 group">
      <span
        className={`flex shrink-0 items-center justify-center rounded-md border ${
          dark
            ? "border-[#c6922c]/40 bg-[#0c0e12]"
            : "border-[#c6922c]/50 bg-[#111318]"
        } ${compact ? "h-9 w-9 p-1" : "h-11 w-11 p-1"}`}
      >
        <img
          src={businessConfig.branding.crestImage}
          alt="Star Litho Crest"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span
          className={`font-heading font-extrabold tracking-[0.06em] ${
            compact ? "text-base" : "text-lg"
          } ${titleColor}`}
        >
          {businessConfig.shortName}
        </span>
        <span
          className={`mt-1 text-[9.5px] font-semibold uppercase tracking-[0.08em] ${subColor}`}
        >
          {businessConfig.tagline}
        </span>
      </span>
    </span>
  );

  if (!href) return content;
  return (
    <Link href={href} className="inline-flex items-center focus-visible:outline-none">
      {content}
    </Link>
  );
}
