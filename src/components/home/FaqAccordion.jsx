"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FaqAccordion({ items }) {
  const [openId, setOpenId] = useState(items?.[0]?.id || null);

  return (
    <div className="divide-y divide-[#e2ddd4] rounded-lg border border-[#e2ddd4] bg-white">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#faf8f4]"
            >
              <span className="font-heading text-sm font-bold text-[#141923] sm:text-base">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#0f3d66] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-[#4a5260]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
