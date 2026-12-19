"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Coins,
  Hammer,
  PackageCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { PricingBreakdown } from "@/lib/types";

interface FairPricingTransparencyCardProps {
  pricing: PricingBreakdown;
  estimatedLaborHours: number;
  mode?: "live-gemini" | "demo-grounded";
  askingPrice?: number;
  collapsible?: boolean;
  defaultOpen?: boolean;
}

export function FairPricingTransparencyCard({
  pricing,
  estimatedLaborHours,
  mode = "demo-grounded",
  askingPrice,
  collapsible = false,
  defaultOpen = true,
}: FairPricingTransparencyCardProps) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(defaultOpen);

  const effectivePrice =
    askingPrice && askingPrice > 0 ? askingPrice : pricing.recommendedFloor;
  const materialCost = Math.max(0, Math.round(pricing.materialCost || 0));
  const craftLaborValue = Math.max(
    0,
    Math.round(pricing.fairLaborValue || Math.max(0, effectivePrice - materialCost))
  );
  const totalParts = Math.max(1, materialCost + craftLaborValue);
  const materialSharePct = Math.min(
    70,
    Math.max(12, Math.round((materialCost / totalParts) * 100))
  );
  const laborSharePct = Math.max(30, 100 - materialSharePct);

  // Direct-to-artisan model passes ~92% of retail price after minor India Post/packaging buffer
  const artisanNetSharePct = 92;
  const hourlyRate = Math.max(
    80,
    Math.round(
      pricing.fairHourlyRate ||
        craftLaborValue / Math.max(estimatedLaborHours || 1, 1)
    )
  );

  return (
    <div
      data-testid="fair-pricing-transparency-card"
      className="rounded-2xl border border-[#e2c48d]/25 bg-[#141312]/80 p-4 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f08046]/45 bg-[#f08046]/15 px-2.5 py-1 text-[11px] font-semibold text-[#f08046]">
            <Sparkles className="h-3 w-3 shrink-0" />
            {t.fairPricingDrawer.badgeAiDrafted}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
            <ShieldCheck className="h-3 w-3 shrink-0" />
            {artisanNetSharePct}% · {t.fairPricingDrawer.payoutDirectBadge}
          </span>
        </div>

        {collapsible && (
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#1c1a18] px-2.5 py-1 text-[11px] font-semibold text-[#e2c48d] hover:border-[#e2c48d]/45"
          >
            <span>{t.fairPricingDrawer.toggleBreakdownOpen}</span>
            {open ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        )}
      </div>

      {(!collapsible || open) && (
        <div className="space-y-3 pt-1">
          <p className="text-[11px] leading-relaxed text-[#faf7f2]/75">
            {mode === "live-gemini"
              ? t.fairPricingDrawer.aiDraftDescLive
              : t.fairPricingDrawer.aiDraftDescGrounded}
          </p>

          {/* Payout Share Bar */}
          <div className="rounded-xl border border-white/10 bg-[#1c1a18]/90 p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#faf7f2] inline-flex items-center gap-1.5">
                <Coins className="h-3.5 w-3.5 text-[#e2c48d]" />
                {t.fairPricingDrawer.payoutShareTitle}
              </span>
              <span className="font-bold text-emerald-300">
                ₹{effectivePrice.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10 flex">
              <div
                style={{ width: `${materialSharePct}%` }}
                className="h-full bg-[#e2c48d]"
                title={`${t.fairPricingDrawer.rawMaterialLabel}: ₹${materialCost}`}
              />
              <div
                style={{ width: `${laborSharePct}%` }}
                className="h-full bg-[#f08046]"
                title={`${t.fairPricingDrawer.craftLaborLabel}: ₹${craftLaborValue}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-lg border border-white/10 bg-[#141312]/80 px-2.5 py-2">
                <div className="flex items-center gap-1.5 text-[#faf7f2]/65">
                  <PackageCheck className="h-3 w-3 text-[#e2c48d] shrink-0" />
                  <span className="truncate">
                    {t.fairPricingDrawer.rawMaterialLabel}
                  </span>
                </div>
                <div className="mt-0.5 font-semibold text-[#e2c48d]">
                  ₹{materialCost.toLocaleString("en-IN")} ({materialSharePct}%)
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#141312]/80 px-2.5 py-2">
                <div className="flex items-center gap-1.5 text-[#faf7f2]/65">
                  <Hammer className="h-3 w-3 text-[#f08046] shrink-0" />
                  <span className="truncate">
                    {t.fairPricingDrawer.craftLaborLabel}
                  </span>
                </div>
                <div className="mt-0.5 font-semibold text-[#f08046]">
                  ₹{craftLaborValue.toLocaleString("en-IN")} (
                  {estimatedLaborHours}h × ₹{hourlyRate})
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-[#faf7f2]/70 border-t border-white/10">
              <span>
                {t.fairPricingDrawer.recommendedFloorLabel}:{" "}
                <strong className="text-[#faf7f2]">
                  ₹{pricing.recommendedFloor.toLocaleString("en-IN")}
                </strong>
              </span>
              <span>
                {t.fairPricingDrawer.urbanCompareLabel}:{" "}
                <strong className="text-[#e2c48d]">
                  ₹{pricing.urbanBenchmark.toLocaleString("en-IN")}
                </strong>
              </span>
            </div>

            <p className="text-[11px] text-emerald-300/85">
              {t.fairPricingDrawer.middlemanCompare}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
