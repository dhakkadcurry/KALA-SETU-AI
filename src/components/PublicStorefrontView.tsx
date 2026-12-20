"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  Copy,
  Loader2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import CraftImage from "./CraftImage";
import { DirectOrderTrustStrip } from "./DirectOrderTrustStrip";
import { FairPricingTransparencyCard } from "./FairPricingTransparencyCard";
import Handicrafts3DScene from "./Handicrafts3DScene";
import Navbar from "./Navbar";
import { useLanguage } from "@/context/LanguageContext";
import { useLowDataMode } from "@/lib/preferences";
import { formatInr, inferShopCategory } from "@/lib/pricing";
import { loadStorefront } from "@/lib/storefront";
import { buildStudioBackdrops } from "@/lib/studioPhoto";
import {
  GeneratedListing,
  ShopListing,
  SupportedLanguage,
} from "@/lib/types";

interface PublicStorefrontViewProps {
  id: string;
  initialListing: GeneratedListing | null;
}

export default function PublicStorefrontView({
  id,
  initialListing,
}: PublicStorefrontViewProps) {
  const { language, langMeta, t } = useLanguage();
  const [lowDataMode] = useLowDataMode();
  const [listing, setListing] = useState<GeneratedListing | null>(
    initialListing
  );
  const [loading, setLoading] = useState(!initialListing);
  const [photoTab, setPhotoTab] = useState<"warm" | "white" | "raw">("warm");
  const [langTabOverride, setLangTabOverride] = useState<
    "en" | "hi" | "regional" | null
  >(null);
  const langTab: "en" | "hi" | "regional" =
    langTabOverride ??
    (language === "hi" ? "hi" : language === "en" ? "en" : "regional");
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let active = true;

    async function hydrate() {
      const resolved = await loadStorefront(id);
      if (!active) return;

      if (resolved) {
        let finalListing = resolved;
        if (
          resolved.photos &&
          resolved.photos.rawDataUrl &&
          resolved.photos.warmStudioDataUrl === resolved.photos.rawDataUrl
        ) {
          try {
            const backdrops = await buildStudioBackdrops({
              rawDataUrl: resolved.photos.rawDataUrl,
            });
            finalListing = {
              ...resolved,
              photos: {
                ...resolved.photos,
                whiteCatalogDataUrl: backdrops.whiteCatalogDataUrl,
                warmStudioDataUrl: backdrops.warmStudioDataUrl,
              },
            };
          } catch {
            // Keep original image path fallback
          }
        }
        setListing(finalListing);
      } else {
        setListing(null);
      }
      setLoading(false);
    }

    void hydrate();

    return () => {
      active = false;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [id]);

  if (loading) {
    return (
      <div className="relative min-h-screen flex items-center justify-center p-6 text-[#faf7f2]">
        <Handicrafts3DScene compact />
        <div className="rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/80 px-8 py-10 text-center backdrop-blur-md">
          <Sparkles className="mx-auto h-7 w-7 animate-spin text-[#f08046]" />
          <p className="mt-3 text-sm text-[#faf7f2]/80">
            {t.storefront.loadingText}
          </p>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="relative min-h-screen flex items-center justify-center p-6 text-[#faf7f2]">
        <Handicrafts3DScene compact />
        <div className="max-w-md rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-8 text-center backdrop-blur-md space-y-4">
          <h1 className="font-display text-2xl font-semibold">
            {t.storefront.notFoundTitle}
          </h1>
          <p className="text-sm text-[#faf7f2]/70">
            {t.storefront.notFoundDesc}
          </p>
          <Link
            href="/?tab=studio"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-6 text-sm font-bold text-[#141312]"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.storefront.createInStudio}
          </Link>
        </div>
      </div>
    );
  }

  const shopMeta = (listing as ShopListing).localizedMeta?.[language];

  const activeTitle =
    langTab === "en"
      ? listing.translations.en.title
      : langTab === "hi"
      ? listing.translations.hi.title
      : shopMeta?.title ??
        listing.translations.byLanguage?.[language]?.title ??
        listing.translations.regional.title;

  const activeDescription =
    langTab === "en"
      ? listing.translations.en.description
      : langTab === "hi"
      ? listing.translations.hi.description
      : shopMeta?.description ??
        listing.translations.byLanguage?.[language]?.description ??
        listing.translations.regional.description;

  const displayArtisanName = shopMeta?.artisanName ?? listing.artisanName;
  const displayCluster = shopMeta?.stateLocation ?? listing.cluster;
  const unitPrice = listing.customAskingPrice ?? listing.pricing.recommendedFloor;

  const activePhotoSrc =
    photoTab === "white"
      ? listing.photos?.whiteCatalogDataUrl || listing.photos?.rawDataUrl
      : photoTab === "raw"
      ? listing.photos?.rawDataUrl
      : listing.photos?.warmStudioDataUrl || listing.photos?.rawDataUrl;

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

  const handleToggleStoryAudio = async () => {
    if (isSpeaking) {
      stopAllAudio();
      return;
    }
    stopAllAudio();

    const text = `${activeTitle}. ${activeDescription}`;
    const targetLang: SupportedLanguage =
      langTab === "en" ? "en" : langTab === "hi" ? "hi" : language;

    setIsLoadingAudio(true);
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, language: targetLang }),
      });
      if (res.ok) {
        const data = (await res.json()) as { audioDataUrl?: string | null };
        if (data.audioDataUrl) {
          const audio = new Audio(data.audioDataUrl);
          audioRef.current = audio;
          audio.onended = () => setIsSpeaking(false);
          audio.onerror = () => setIsSpeaking(false);
          setIsSpeaking(true);
          setIsLoadingAudio(false);
          await audio.play();
          return;
        }
      }
    } catch {
      // Fall back to speechSynthesis
    } finally {
      setIsLoadingAudio(false);
    }

    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang =
      langTab === "en"
        ? "en-IN"
        : langTab === "hi"
        ? "hi-IN"
        : langMeta.speechLang;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    synth.speak(utterance);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unsupported
    }
  };

  const whatsappBuyerHref = `https://wa.me/${
    listing.artisanPhone || "919876543210"
  }?text=${encodeURIComponent(
    `Namaste ${displayArtisanName}! I would like to inquire about "${activeTitle}" (${formatInr(
      unitPrice
    )}) via KalaSetu AI.`
  )}`;

  return (
    <div className="relative min-h-screen text-[#faf7f2]">
      <Handicrafts3DScene compact />

      <Navbar />

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 pt-5 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-[#1c1a18]/80 px-4 text-xs font-semibold text-[#faf7f2] hover:border-[#e2c48d]/50"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#f08046]" />
          {t.storefront.backToBuyers}
        </Link>

        <div className="flex items-center gap-2">
          <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]">
            <ShieldCheck className="h-4 w-4 text-[#f08046]" />
            {t.storefront.verifiedHeader}
          </span>
          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#e2c48d]/30 bg-[#1c1a18]/80 px-3.5 text-xs font-semibold text-[#e2c48d] hover:bg-[#e2c48d]/15"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                {t.storefront.copiedLink}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {t.storefront.shareLink}
              </>
            )}
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-12 items-start rounded-3xl border border-[#e2c48d]/20 bg-[#1c1a18]/80 p-5 sm:p-8 backdrop-blur-md shadow-2xl">
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#e2c48d]/25 bg-[#141312] shadow-xl">
              {activePhotoSrc ? (
                <CraftImage
                  src={activePhotoSrc}
                  alt={activeTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  lowData={lowDataMode}
                  fallbackLabel={activeTitle}
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-[#faf7f2]/50">
                  Craft studio photo preview
                </div>
              )}
              <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#141312]/85 px-3 py-1 text-[11px] font-semibold text-[#e2c48d] border border-[#e2c48d]/30 backdrop-blur-md">
                <BadgeCheck className="h-3.5 w-3.5 text-[#f08046]" />
                {t.storefront.handmadeBadge}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPhotoTab("warm")}
                className={`min-h-[44px] rounded-xl px-3 text-xs font-semibold border transition-all ${
                  photoTab === "warm"
                    ? "border-[#f08046] bg-[#f08046]/20 text-[#faf7f2]"
                    : "border-white/10 bg-[#141312]/70 text-[#faf7f2]/70 hover:text-[#faf7f2]"
                }`}
              >
                {t.storefront.photoWarm}
              </button>
              <button
                type="button"
                onClick={() => setPhotoTab("white")}
                className={`min-h-[44px] rounded-xl px-3 text-xs font-semibold border transition-all ${
                  photoTab === "white"
                    ? "border-[#e2c48d] bg-[#faf7f2] text-[#141312]"
                    : "border-white/10 bg-[#141312]/70 text-[#faf7f2]/70 hover:text-[#faf7f2]"
                }`}
              >
                {t.storefront.photoWhite}
              </button>
              <button
                type="button"
                onClick={() => setPhotoTab("raw")}
                className={`min-h-[44px] rounded-xl px-3 text-xs font-semibold border transition-all ${
                  photoTab === "raw"
                    ? "border-[#e2c48d] bg-[#e2c48d]/20 text-[#e2c48d]"
                    : "border-white/10 bg-[#141312]/70 text-[#faf7f2]/70 hover:text-[#faf7f2]"
                }`}
              >
                {t.storefront.photoRaw}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c48d]/25 bg-[#141312]/80 px-3 py-1 text-xs font-medium text-[#e2c48d]">
                <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                {displayCluster}
              </span>

              <div className="inline-flex rounded-xl border border-white/15 bg-[#141312]/80 p-1">
                <button
                  type="button"
                  onClick={() => setLangTabOverride("en")}
                  className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold ${
                    langTab === "en"
                      ? "bg-[#f08046] text-[#141312]"
                      : "text-[#faf7f2]/70"
                  }`}
                >
                  {t.studio.tabEnglish}
                </button>
                <button
                  type="button"
                  onClick={() => setLangTabOverride("hi")}
                  className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold ${
                    langTab === "hi"
                      ? "bg-[#f08046] text-[#141312]"
                      : "text-[#faf7f2]/70"
                  }`}
                >
                  {t.studio.tabHindi}
                </button>
                {language !== "en" && language !== "hi" && (
                  <button
                    type="button"
                    onClick={() => setLangTabOverride("regional")}
                    className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold ${
                      langTab === "regional"
                        ? "bg-[#f08046] text-[#141312]"
                        : "text-[#faf7f2]/70"
                    }`}
                  >
                    {langMeta.nativeLabel}
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#f08046]">
                {t.shops.categories[
                  (listing as ShopListing).shopCategory ??
                    inferShopCategory(listing.category, listing.productTitle)
                ]}{" "}
                · {t.storefront.craftedByPrefix} {displayArtisanName}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#faf7f2]">
                {activeTitle}
              </h1>
            </div>

            <div className="rounded-2xl border border-[#e2c48d]/30 bg-gradient-to-br from-[#141312]/90 to-[#1f1a16]/90 p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-display text-4xl font-bold text-[#faf7f2]">
                  {formatInr(unitPrice)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e2c48d]/15 border border-[#e2c48d]/35 px-3 py-1 text-xs font-bold text-[#e2c48d]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#f08046]" />
                  {t.storefront.directBadge}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#e2c48d]">
                  {t.storefront.heritageHeading}
                </h2>
                <button
                  type="button"
                  disabled={isLoadingAudio}
                  onClick={handleToggleStoryAudio}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f08046] hover:underline"
                >
                  {isLoadingAudio ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : isSpeaking ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" />
                      {t.storefront.stopAudio}
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" />
                      {t.storefront.listenStory}
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-[#faf7f2]/85">
                {activeDescription}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {listing.materialsDetected.map((mat) => (
                <span
                  key={mat}
                  className="rounded-full border border-[#e2c48d]/30 bg-[#e2c48d]/10 px-3 py-1 text-xs font-medium text-[#e2c48d]"
                >
                  {mat}
                </span>
              ))}
            </div>

            <div className="pt-2 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <Link
                  href={`/place-order?item=${encodeURIComponent(listing.id)}`}
                  className="min-h-[56px] rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-5 py-4 text-sm sm:text-base font-bold text-[#141312] shadow-[0_12px_32px_rgba(240,128,70,0.28)] hover:brightness-105 flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="h-5 w-5" />
                  {t.storefront.placeOrderCta}
                </Link>

                <a
                  href={whatsappBuyerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[56px] rounded-2xl bg-gradient-to-r from-[#25D366] to-[#1da851] px-5 py-4 text-sm sm:text-base font-bold text-[#0c1a11] shadow-[0_12px_32px_rgba(37,211,102,0.25)] hover:brightness-105 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  {t.storefront.whatsappCta}
                </a>
              </div>
              <p className="text-center text-[11px] text-[#faf7f2]/55">
                {t.storefront.shippingFootnotePrefix} {displayCluster}
              </p>
            </div>

            <FairPricingTransparencyCard
              pricing={listing.pricing}
              estimatedLaborHours={listing.estimatedLaborHours}
              mode={listing.mode}
              askingPrice={unitPrice}
              collapsible
              defaultOpen
            />

            {(shopMeta?.aiReview ||
              listing.aiReviewByLanguage?.[language] ||
              listing.aiReview) && (
              <div
                data-testid="storefront-ai-review-card"
                className="rounded-2xl border border-[#e2c48d]/30 bg-gradient-to-br from-[#f08046]/12 via-[#141312]/90 to-[#e2c48d]/10 p-4 space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e2c48d]">
                  <Sparkles className="h-3.5 w-3.5 text-[#f08046] shrink-0" />
                  <span>{t.shops.aiReviewHeading}</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#faf7f2]/88">
                  {shopMeta?.aiReview ??
                    listing.aiReviewByLanguage?.[language] ??
                    listing.aiReview}
                </p>
              </div>
            )}

            <DirectOrderTrustStrip compact />
          </div>
        </div>
      </main>
    </div>
  );
}
