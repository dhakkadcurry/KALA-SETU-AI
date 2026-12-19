"use client";

import React from "react";
import { MapPin, ShieldCheck, WalletCards } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface DirectOrderTrustStripProps {
  compact?: boolean;
}

const ICONS = [MapPin, ShieldCheck, WalletCards] as const;

export function DirectOrderTrustStrip({
  compact = false,
}: DirectOrderTrustStripProps) {
  const { t } = useLanguage();

  return (
    <section
      data-testid="direct-order-trust-strip"
      className={`rounded-2xl border border-[#e2c48d]/25 bg-[#1c1a18]/80 backdrop-blur-md ${
        compact ? "p-3.5 space-y-2.5" : "p-4 sm:p-5 space-y-3"
      }`}
    >
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#e2c48d]">
        <ShieldCheck className="h-4 w-4 text-[#f08046] shrink-0" />
        <span>{t.shops.trustTitle}</span>
      </div>

      <div
        className={`grid gap-2.5 ${
          compact ? "grid-cols-1" : "sm:grid-cols-3"
        }`}
      >
        {t.shops.trustPillars.map((pillar, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <div
              key={pillar.title}
              className="rounded-xl border border-white/10 bg-[#141312]/75 p-3 flex items-start gap-2.5"
            >
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#e2c48d]/25 bg-[#f08046]/15 text-[#f08046]">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#faf7f2]">
                  {pillar.title}
                </div>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#faf7f2]/70">
                  {pillar.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
