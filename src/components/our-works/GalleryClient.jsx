"use client";

import { useState } from "react";
import Link from "next/link";
import { Maximize2, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

const GALLERY_CATEGORIES = [
  "All",
  "ACP & Glow Signs",
  "Back Light & Flex",
  "Vinyl & In-Shop",
  "Promotional Print",
];

export function GalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeWork, setActiveWork] = useState(null);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((item) => item.category === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="border-b border-[#e4ddd0] pb-8">
        <Badge variant="outline">Portfolio &amp; Products Showcase</Badge>
        <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#111318] sm:text-4xl">
          Our Works &amp; Printing Capabilities
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4a4f5a] sm:text-base">
          Explore ACP glow sign boards, backlit displays, outdoor banners, interior vinyl graphics, standees, offset posters, retail danglers, and branded corporate gifts delivered by Star Litho Digital Printing.
        </p>
      </div>

      {/* Category Filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        {GALLERY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
              selectedCategory === cat
                ? "border-[#111318] bg-[#111318] text-[#e5bf65]"
                : "border-[#d6cfc0] bg-white text-[#4a4f5a] hover:bg-[#faf8f3] hover:text-[#111318]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((work) => (
          <article
            key={work.id}
            className="flex flex-col overflow-hidden rounded-lg border border-[#e4ddd0] bg-white shadow-2xs"
          >
            <div className="group relative aspect-[4/3] overflow-hidden border-b border-[#e4ddd0]">
              <img
                src={work.image}
                alt={work.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <button
                type="button"
                onClick={() => setActiveWork(work)}
                aria-label={`Preview ${work.title}`}
                className="absolute right-3 top-3 rounded-md bg-[#111318]/80 p-2 text-white backdrop-blur-xs hover:bg-[#111318]"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#a8791e]">
                {work.category}
              </p>
              <h2 className="mt-1 font-heading text-lg font-bold text-[#111318]">
                {work.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4a4f5a]">
                {work.description}
              </p>
              <p className="mt-3 font-mono text-[11px] text-[#696e79]">
                {work.specsSummary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#f3efe6] pt-4">
                <Link
                  href={`/quote/?product=${encodeURIComponent(work.relatedProductSlug)}`}
                  className="flex-1"
                >
                  <Button variant="accent" size="sm" className="w-full">
                    Request Similar Work
                  </Button>
                </Link>
                <Link href={`/products/${work.relatedProductSlug}/`}>
                  <Button variant="outline" size="sm">
                    Service Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Preview Dialog */}
      <Dialog
        open={Boolean(activeWork)}
        onClose={() => setActiveWork(null)}
        title={activeWork?.title}
        description={activeWork?.relatedService}
        className="max-w-3xl"
      >
        {activeWork && (
          <div className="space-y-4">
            <img
              src={activeWork.image}
              alt={activeWork.title}
              className="max-h-[60vh] w-full rounded-md object-cover"
            />
            <p className="text-sm leading-relaxed text-[#4a4f5a]">
              {activeWork.description}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e4ddd0] pt-4">
              <span className="font-mono text-xs text-[#696e79]">
                {activeWork.specsSummary}
              </span>
              <Link
                href={`/quote/?product=${encodeURIComponent(activeWork.relatedProductSlug)}`}
              >
                <Button variant="accent" size="sm">
                  Request Similar Work
                </Button>
              </Link>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
