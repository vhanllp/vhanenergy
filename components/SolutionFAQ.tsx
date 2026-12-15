"use client";

import { useState } from "react";
import type { SolutionFAQItem } from "@/lib/data/solutions";

interface SolutionFAQProps {
  items: SolutionFAQItem[];
}

export function SolutionFAQ({ items }: SolutionFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ets-line border-t border-b border-ets-line">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="bg-white">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-6 md:py-7 px-6 md:px-8 flex items-start justify-between gap-6 text-left group transition-colors hover:bg-ets-bg/60"
            >
              <div className="flex items-baseline gap-4 md:gap-6">
                <span className="font-mono text-xs font-medium tracking-widest text-ets-accent shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-lg md:text-xl font-bold text-ets-navy group-hover:text-ets-accent transition-colors tracking-tight">
                  {item.question}
                </span>
              </div>
              <span
                className={`font-mono text-xl leading-none text-ets-steel shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-45 text-ets-accent" : ""
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            {isOpen && (
              <div className="px-6 md:px-8 pb-7 pl-14 md:pl-20">
                <p className="text-base md:text-lg text-ets-steel font-medium leading-relaxed max-w-3xl">
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
