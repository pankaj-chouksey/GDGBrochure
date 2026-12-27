"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FUNDING_BREAKDOWN, SITE_CONFIG } from "@/data/sponsorship";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function FundingBreakdown() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const total = SITE_CONFIG.sponsorshipTarget;

  return (
    <section
      id="funding"
      className="relative bg-[#F8F9FC] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="rounded-[36px] border border-[#E5E9F2] bg-white p-7 shadow-soft sm:p-10 lg:p-14">
          {/* Header Row */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#34A853] uppercase">
                <span className="h-1.5 w-6 rounded-full bg-[#34A853]" />
                Funding Breakdown
              </span>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#17233B]">
                Your contribution creates the experience.
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col lg:items-end">
              <span className="text-xs font-semibold tracking-wider text-[#667085] uppercase">
                Sponsorship Target
              </span>
              <span className="mt-1 font-display text-4xl font-bold tracking-tight text-[#17233B] sm:text-5xl">
                {SITE_CONFIG.sponsorshipTargetFormatted}
              </span>
            </Reveal>
          </div>

          {/* Animated Segmented Horizontal Progress Bar */}
          <div className="mt-12">
            <div
              role="img"
              aria-label={`Illustrative budget allocation totaling ${SITE_CONFIG.sponsorshipTargetFormatted}`}
              className="flex h-7 w-full gap-1.5 overflow-hidden rounded-full bg-[#F1F4F9] p-1.5 sm:h-9"
            >
              {FUNDING_BREAKDOWN.map((item, idx) => {
                const percent = (item.amount / total) * 100;
                const isDimmed = activeId !== null && activeId !== item.id;

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onFocus={() => setActiveId(item.id)}
                    onBlur={() => setActiveId(null)}
                    aria-label={`${item.label}: ${item.amountFormatted} (${Math.round(percent)}%)`}
                    initial={{ flexGrow: 0, opacity: 0.4 }}
                    whileInView={{ flexGrow: percent, opacity: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.85,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      backgroundColor: item.color,
                      opacity: isDimmed ? 0.35 : 1,
                    }}
                    className={cn(
                      "h-full min-w-[10px] rounded-full transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17233B]"
                    )}
                  />
                );
              })}
            </div>
          </div>

          {/* Category Rows */}
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {FUNDING_BREAKDOWN.map((item) => {
              const percent = Math.round((item.amount / total) * 100);
              const isActive = activeId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveId(item.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(item.id)}
                  onBlur={() => setActiveId(null)}
                  className={cn(
                    "flex flex-col items-start rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4]",
                    isActive
                      ? "border-[#17233B]/20 bg-[#F8F9FC] shadow-sm -translate-y-0.5"
                      : "border-[#E5E9F2] bg-white hover:bg-[#F8F9FC]"
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-xs font-semibold text-[#667085]">
                      {percent}%
                    </span>
                  </div>

                  <p className="mt-4 font-display text-2xl font-bold text-[#17233B]">
                    {item.amountFormatted}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#17233B]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">
                    {item.note}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Total Bar & Disclaimer */}
          <div className="mt-10 flex flex-col gap-3 border-t border-[#E5E9F2] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#667085] sm:text-sm">
              Illustrative budget allocation — subject to final event
              quotations and requirements.
            </p>
            <p className="font-display text-base font-bold text-[#17233B]">
              Total: {SITE_CONFIG.sponsorshipTargetFormatted}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
