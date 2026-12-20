"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  IndianRupee,
  Loader2,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatInr } from "@/lib/pricing";
import { PricingBreakdown } from "@/lib/types";

interface FairPriceCardProps {
  pricing: PricingBreakdown;
  laborHours: number;
  voiceSummaryScript: string;
  seasonalTipOverride?: string;
  customAskingPrice?: number;
  onAdjustPricing?: (next: {
    laborHours: number;
    askingPrice?: number;
  }) => void;
}

export default function FairPriceCard({
  pricing,
  laborHours,
  voiceSummaryScript,
  seasonalTipOverride,
  customAskingPrice,
  onAdjustPricing,
}: FairPriceCardProps) {
  const { language, langMeta, t } = useLanguage();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [usedNeuralTts, setUsedNeuralTts] = useState(false);
  const [ttsNotice, setTtsNotice] = useState<string | null>(null);
  const [priceAccepted, setPriceAccepted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activePrice = customAskingPrice ?? pricing.recommendedFloor;
  const isBelowFloor = activePrice < pricing.recommendedFloor;
  const shippingAndPlatformFee = Math.round(activePrice * 0.08);
  const directTakeHome = Math.max(0, activePrice - shippingAndPlatformFee);
  const middlemanGainPct = Math.round(
    ((directTakeHome - pricing.localFairPrice) /
      Math.max(pricing.localFairPrice, 1)) *
      100
  );

  const stopAllAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [voiceSummaryScript, language]);

  const handleToggleSpeech = async () => {
    if (isSpeaking) {
      stopAllAudio();
      return;
    }

    stopAllAudio();
    setTtsNotice(null);
    setUsedNeuralTts(false);
    setIsLoadingAudio(true);

    // 1. Try Server-Side Gemini 3.8 Neural TTS first when GEMINI_API_KEY is available
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: voiceSummaryScript, language }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          audioDataUrl?: string | null;
          fallback?: boolean;
        };
        if (data.audioDataUrl) {
          const audio = new Audio(data.audioDataUrl);
          audioRef.current = audio;
          audio.onended = () => setIsSpeaking(false);
          audio.onerror = () => setIsSpeaking(false);
          setUsedNeuralTts(true);
          setIsSpeaking(true);
          setIsLoadingAudio(false);
          await audio.play();
          return;
        }
      }
    } catch {
      // Fall back to browser speechSynthesis
    } finally {
      setIsLoadingAudio(false);
    }

    // 2. Fallback to browser Web Speech API
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setTtsNotice(t.fairPrice.ttsUnsupported);
      return;
    }

    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(voiceSummaryScript);
    utterance.lang = langMeta.speechLang;
    utterance.rate = 0.95;

    const voices = synth.getVoices();
    const exactVoice = voices.find((v) =>
      v.lang.toLowerCase().startsWith(language)
    );
    const indianEnglishVoice = voices.find((v) =>
      v.lang.toLowerCase().includes("en-in")
    );
    if (exactVoice) {
      utterance.voice = exactVoice;
    } else if (indianEnglishVoice) {
      utterance.voice = indianEnglishVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      setTtsNotice(t.fairPrice.ttsUnavailable);
    };

    synth.speak(utterance);
  };

  const maxPrice = Math.max(
    pricing.urbanBenchmark,
    pricing.recommendedFloor,
    activePrice,
    pricing.localFairPrice,
    100
  );

  const localWidth = Math.max(
    18,
    Math.round((pricing.localFairPrice / maxPrice) * 100)
  );
  const floorWidth = Math.max(
    24,
    Math.round((activePrice / maxPrice) * 100)
  );
  const urbanWidth = Math.max(
    28,
    Math.round((pricing.urbanBenchmark / maxPrice) * 100)
  );
  const liveUplift = Math.max(
    0,
    Math.round(
      ((activePrice - pricing.localFairPrice) /
        Math.max(pricing.localFairPrice, 1)) *
        100
    )
  );
  const multiplier = (
    activePrice / Math.max(pricing.localFairPrice, 1)
  ).toFixed(1);

  return (
    <div className="rounded-2xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 sm:p-6 backdrop-blur-md space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#e2c48d]">
            <IndianRupee className="h-3.5 w-3.5 text-[#f08046]" />
            {t.fairPrice.heading}
          </div>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#faf7f2]">
            {formatInr(activePrice)}{" "}
            <span className="text-sm font-sans font-normal text-[#faf7f2]/65">
              {t.fairPrice.recommendedFloorSuffix}
            </span>
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f08046]/40 bg-[#f08046]/15 px-3 py-1.5 text-xs font-bold text-[#f08046]">
          <TrendingUp className="h-3.5 w-3.5" />
          +{liveUplift}% ({multiplier}x {t.fairPrice.fairUpliftSuffix})
        </span>
      </div>

      {/* Horizontal Price Comparison Bars */}
      <div className="space-y-3.5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#faf7f2]/70">{t.fairPrice.localPriceLabel}</span>
            <span className="font-mono font-semibold text-[#faf7f2]/85">
              {formatInr(pricing.localFairPrice)}
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#faf7f2]/40 transition-all duration-500"
              style={{ width: `${localWidth}%` }}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#f08046]">
              {t.fairPrice.kalasetuFloorLabel}
            </span>
            <span className="font-mono font-bold text-[#f08046]">
              {formatInr(activePrice)}
            </span>
          </div>
          <div className="h-4 w-full overflow-hidden rounded-full bg-white/10 ring-1 ring-[#f08046]/30">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#f08046] to-[#ff9f68] transition-all duration-500"
              style={{ width: `${floorWidth}%` }}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#e2c48d]">
              {t.fairPrice.urbanBenchmarkLabel}
            </span>
            <span className="font-mono font-semibold text-[#e2c48d]">
              {formatInr(pricing.urbanBenchmark)}
            </span>
          </div>
          <div className="h-3.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#b59130] to-[#e2c48d] transition-all duration-500"
              style={{ width: `${urbanWidth}%` }}
            />
          </div>
        </div>
      </div>

      {/* Transparent 3-Line Explainable AI Fair-Pricing Breakdown */}
      <div
        data-testid="fair-price-3line-breakdown"
        className="rounded-xl border border-[#e2c48d]/25 bg-[#141312]/80 divide-y divide-white/10"
      >
        <div className="flex items-start justify-between gap-3 px-3.5 py-3 text-xs">
          <div>
            <p className="font-semibold text-[#faf7f2]">
              {t.fairPrice.line1Label}
            </p>
            <p className="text-[11px] text-[#faf7f2]/60 mt-0.5">
              {formatInr(pricing.materialCost)} {t.fairPrice.materialsLabel.toLowerCase()} +{" "}
              {laborHours}h × {formatInr(pricing.fairHourlyRate)}
              {t.fairPrice.perHourSuffix} ({t.fairPrice.line1SubPrefix})
            </p>
          </div>
          <span className="font-mono text-sm font-bold text-[#e2c48d] shrink-0">
            {formatInr(pricing.materialCost + pricing.fairLaborValue)}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 px-3.5 py-3 text-xs">
          <div>
            <p className="font-semibold text-[#faf7f2]">
              {t.fairPrice.line2Label}
            </p>
            <p className="text-[11px] text-[#faf7f2]/60 mt-0.5">
              {t.fairPrice.line2Sub}
            </p>
          </div>
          <span className="font-mono text-sm font-semibold text-[#faf7f2]/85 shrink-0">
            {formatInr(shippingAndPlatformFee)}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 px-3.5 py-3 text-xs bg-emerald-500/10 rounded-b-xl">
          <div>
            <p className="font-bold text-emerald-300">
              {t.fairPrice.line3Label}
            </p>
            <p className="text-[11px] text-emerald-200/80 mt-0.5">
              {middlemanGainPct >= 0 ? `+${middlemanGainPct}%` : `${middlemanGainPct}%`}{" "}
              {t.fairPrice.line3VsMiddleman} ({formatInr(pricing.localFairPrice)})
            </p>
          </div>
          <span className="font-mono text-base font-extrabold text-emerald-300 shrink-0">
            {formatInr(directTakeHome)}
          </span>
        </div>
      </div>

      {/* Interactive Artisan Controls: Accept Fair Price + -₹50 / +₹50 */}
      {onAdjustPricing && (
        <div className="rounded-xl border border-[#e2c48d]/20 bg-[#141312]/65 p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              data-testid="accept-fair-price-btn"
              onClick={() => {
                setPriceAccepted(true);
                onAdjustPricing({
                  laborHours,
                  askingPrice: pricing.recommendedFloor,
                });
              }}
              className={`min-h-[42px] flex-1 rounded-xl px-4 text-xs font-bold transition-all inline-flex items-center justify-center gap-1.5 ${
                priceAccepted && activePrice === pricing.recommendedFloor
                  ? "border border-emerald-400/50 bg-emerald-500/20 text-emerald-300"
                  : "bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312] hover:brightness-105"
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {priceAccepted && activePrice === pricing.recommendedFloor
                ? t.fairPrice.fairPriceAcceptedBadge
                : `${t.fairPrice.acceptFairPriceBtn} (${formatInr(
                    pricing.recommendedFloor
                  )})`}
            </button>

            <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#1c1a18] p-1">
              <button
                type="button"
                data-testid="price-minus-50"
                aria-label="Decrease price by ₹50"
                onClick={() => {
                  setPriceAccepted(false);
                  onAdjustPricing({
                    laborHours,
                    askingPrice: Math.max(100, activePrice - 50),
                  });
                }}
                className="min-h-[34px] rounded-lg border border-white/15 bg-[#141312] px-2.5 text-[11px] font-bold text-[#faf7f2] hover:border-[#f08046] inline-flex items-center gap-1"
              >
                <Minus className="h-3 w-3" />
                ₹50
              </button>
              <span className="min-w-[58px] text-center font-mono text-xs font-bold text-[#f08046]">
                {formatInr(activePrice)}
              </span>
              <button
                type="button"
                data-testid="price-plus-50"
                aria-label="Increase price by ₹50"
                onClick={() => {
                  setPriceAccepted(false);
                  onAdjustPricing({
                    laborHours,
                    askingPrice: activePrice + 50,
                  });
                }}
                className="min-h-[34px] rounded-lg border border-white/15 bg-[#141312] px-2.5 text-[11px] font-bold text-[#faf7f2] hover:border-[#f08046] inline-flex items-center gap-1"
              >
                <Plus className="h-3 w-3" />
                ₹50
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#1c1a18] px-3 py-2">
            <span className="text-[11px] font-medium text-[#faf7f2]/75">
              {t.fairPrice.adjustHoursLabel}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Decrease labor hours"
                onClick={() => {
                  setPriceAccepted(false);
                  onAdjustPricing({
                    laborHours: Math.max(1, Number((laborHours - 0.5).toFixed(1))),
                    askingPrice: customAskingPrice,
                  });
                }}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#141312] text-[#faf7f2] hover:border-[#f08046]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-10 text-center font-mono text-xs font-bold text-[#e2c48d]">
                {laborHours}h
              </span>
              <button
                type="button"
                aria-label="Increase labor hours"
                onClick={() => {
                  setPriceAccepted(false);
                  onAdjustPricing({
                    laborHours: Math.min(40, Number((laborHours + 0.5).toFixed(1))),
                    askingPrice: customAskingPrice,
                  });
                }}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#141312] text-[#faf7f2] hover:border-[#f08046]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {isBelowFloor && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-400/35 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200">
              <span className="flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                {t.fairPrice.belowFloorWarning}{" "}
                <strong>{formatInr(pricing.recommendedFloor)}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setPriceAccepted(true);
                  onAdjustPricing({
                    laborHours,
                    askingPrice: undefined,
                  });
                }}
                className="inline-flex items-center gap-1 font-semibold text-[#e2c48d] hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                {t.fairPrice.resetRecommended}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Seasonal Demand Tip */}
      <div className="rounded-xl border border-[#e2c48d]/25 bg-gradient-to-r from-[#f08046]/10 via-[#e2c48d]/10 to-transparent p-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#e2c48d]">
          <Sparkles className="h-3.5 w-3.5 text-[#f08046]" />
          <span>
            {t.fairPrice.seasonalTipPrefix} ·{" "}
            {pricing.seasonalPeakByLanguage?.[language] ?? pricing.seasonalPeak}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#faf7f2]/85">
          {seasonalTipOverride ??
            pricing.seasonalDemandTipByLanguage?.[language] ??
            pricing.seasonalDemandTip}
        </p>
      </div>

      {/* Neural / Browser Voice Playback */}
      <div className="space-y-2 pt-1">
        <button
          type="button"
          disabled={isLoadingAudio}
          onClick={handleToggleSpeech}
          className={`min-h-[52px] w-full rounded-xl px-4 py-3 text-sm font-bold transition-all flex items-center justify-center gap-2.5 shadow-lg ${
            isSpeaking
              ? "bg-[#f08046] text-[#141312] ring-2 ring-[#e2c48d]"
              : "border border-[#e2c48d]/40 bg-[#141312]/90 text-[#e2c48d] hover:bg-[#e2c48d] hover:text-[#141312]"
          }`}
        >
          {isLoadingAudio ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : isSpeaking ? (
            <>
              <VolumeX className="h-5 w-5 animate-pulse" />
              {t.fairPrice.stopBtnPrefix} ({langMeta.nativeLabel})
            </>
          ) : (
            <>
              <Volume2 className="h-5 w-5" />
              {t.fairPrice.listenBtnPrefix} ({langMeta.nativeLabel})
            </>
          )}
        </button>

        {usedNeuralTts && isSpeaking && (
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#e2c48d]">
            <Sparkles className="h-3 w-3 text-[#f08046]" />
            {t.fairPrice.neuralTtsBadge}
          </div>
        )}

        <p className="text-[11px] leading-relaxed text-[#faf7f2]/65 italic">
          &ldquo;{voiceSummaryScript}&rdquo;
        </p>
        {ttsNotice && (
          <p className="text-[11px] text-[#f08046]">{ttsNotice}</p>
        )}
      </div>
    </div>
  );
}
