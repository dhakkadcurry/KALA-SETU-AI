"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Cpu,
  ExternalLink,
  MapPin,
  MessageCircle,
  PauseCircle,
  Play,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Store,
  Tag,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SEEDED_SHOP_STORES } from "@/data/sample_shops";
import {
  useRemovedStoreIds,
  useSellerStoreOverrides,
  useStoreItemOverrides,
} from "@/lib/authStore";
import { useLowDataMode } from "@/lib/preferences";
import { formatInr } from "@/lib/pricing";
import { sellerProfileToShopListing } from "@/lib/storefront";
import {
  SellerProfile,
  ShopCategory,
  ShopListing,
  SupportedLanguage,
} from "@/lib/types";
import CraftImage from "./CraftImage";
import { DirectOrderTrustStrip } from "./DirectOrderTrustStrip";
import { FairPricingTransparencyCard } from "./FairPricingTransparencyCard";

interface ShopsMarketplaceProps {
  shops: ShopListing[];
  customStores?: SellerProfile[];
  justPublishedId?: string | null;
  onSwitchToStudio: () => void;
}

type PriceFilter = "all" | "under1000" | "1000to2500" | "above2500";

const CATEGORY_ORDER: ShopCategory[] = [
  "all",
  "terracotta",
  "ceramics",
  "handloom",
  "brass",
  "embroidery",
  "bamboo",
  "folk",
];

function getLocalizedShopContent(
  shop: ShopListing,
  language: SupportedLanguage
) {
  const aiReviewFallback =
    shop.aiReviewByLanguage?.[language] ??
    shop.aiReview ??
    shop.localizedMeta?.en?.aiReview ??
    "";

  if (shop.localizedMeta?.[language]) {
    const meta = shop.localizedMeta[language];
    return {
      title: meta.title,
      description: meta.description,
      artisanName: meta.artisanName,
      stateLocation: meta.stateLocation,
      seasonalTip:
        meta.seasonalTip ??
        shop.pricing.seasonalDemandTipByLanguage?.[language] ??
        shop.pricing.seasonalDemandTip,
      aiReview: meta.aiReview ?? aiReviewFallback,
    };
  }

  const byLang = shop.translations.byLanguage?.[language];
  const fallbackBlock =
    byLang ??
    (language === "hi"
      ? shop.translations.hi
      : language === "en"
      ? shop.translations.en
      : shop.translations.regional.code === language
      ? shop.translations.regional
      : shop.translations.en);

  return {
    title: fallbackBlock.title || shop.productTitle,
    description: fallbackBlock.description || shop.craftStory,
    artisanName: shop.artisanName,
    stateLocation: shop.stateLocation || shop.cluster,
    seasonalTip:
      shop.pricing.seasonalDemandTipByLanguage?.[language] ??
      shop.pricing.seasonalDemandTip,
    aiReview: aiReviewFallback,
  };
}

export default function ShopsMarketplace({
  shops,
  customStores = [],
  justPublishedId,
  onSwitchToStudio,
}: ShopsMarketplaceProps) {
  const { language, t } = useLanguage();
  const [lowDataMode] = useLowDataMode();
  const removedStoreIds = useRemovedStoreIds();
  const storeOverrides = useSellerStoreOverrides();
  const itemOverrides = useStoreItemOverrides();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ShopCategory>("all");
  const [activeTag, setActiveTag] = useState<string>("all");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [fairVerifiedOnly, setFairVerifiedOnly] = useState(true);
  const [selectedShopState, setSelectedShop] = useState<ShopListing | null>(null);
  const [verticalPaused, setVerticalPaused] = useState(false);
  const [verticalStep, setVerticalStep] = useState(0);
  const [horizontalPaused, setHorizontalPaused] = useState(false);
  const [horizontalStep, setHorizontalStep] = useState(0);

  const removedIdsSet = useMemo(
    () => new Set(removedStoreIds),
    [removedStoreIds]
  );

  const activeSeededStores = useMemo(
    () => SEEDED_SHOP_STORES.filter((st) => !removedIdsSet.has(st.id)),
    [removedIdsSet]
  );

  const customShopListings = useMemo(
    () =>
      customStores
        .filter((seller) => !removedIdsSet.has(seller.id))
        .map((seller) => sellerProfileToShopListing(seller)),
    [customStores, removedIdsSet]
  );

  // Merge newly registered Seller stores with marketplace shops, apply live Seller Dashboard edits, and exclude removed items
  const allMarketplaceShops = useMemo(() => {
    const visibleShops = shops.filter(
      (s) =>
        !removedIdsSet.has(s.id) &&
        (!s.sellerId || !removedIdsSet.has(s.sellerId)) &&
        !itemOverrides[s.id]?.removed &&
        !storeOverrides[s.sellerId ?? s.id]?.paused
    );
    const existingIds = new Set(visibleShops.map((s) => s.id));
    const uniqueCustom = customShopListings.filter(
      (cs) =>
        !existingIds.has(cs.id) &&
        !itemOverrides[cs.id]?.removed &&
        !storeOverrides[cs.sellerId ?? cs.id]?.paused
    );
    const seenTitles = new Set<string>();
    const deduped: ShopListing[] = [];
    for (const shop of [...uniqueCustom, ...visibleShops]) {
      const signature = `${shop.productTitle.trim().toLowerCase()}::${shop.artisanName.trim().toLowerCase()}`;
      if (seenTitles.has(signature)) continue;
      seenTitles.add(signature);
      deduped.push(shop);
    }

    return deduped.map((shop) => {
      const storeKey = shop.sellerId ?? shop.id;
      const storeOv = storeOverrides[storeKey];
      const itemOv = itemOverrides[shop.id];
      if (!storeOv && !itemOv) return shop;

      const updatedMeta =
        storeOv && shop.localizedMeta
          ? (Object.fromEntries(
              Object.entries(shop.localizedMeta).map(([lang, meta]) => [
                lang,
                {
                  ...meta,
                  artisanName: storeOv.storeName || meta.artisanName,
                  stateLocation: storeOv.location || meta.stateLocation,
                },
              ])
            ) as ShopListing["localizedMeta"])
          : shop.localizedMeta;

      return {
        ...shop,
        ...(storeOv
          ? {
              artisanName: storeOv.storeName || shop.artisanName,
              artisanPhone: storeOv.phone || shop.artisanPhone,
              artisanUpiId: storeOv.upiId ?? shop.artisanUpiId,
              cluster: storeOv.location || shop.cluster,
              stateLocation: storeOv.location || shop.stateLocation,
              workplacePhoto: storeOv.workplacePhoto || shop.workplacePhoto,
              localizedMeta: updatedMeta,
            }
          : {}),
        ...(typeof itemOv?.customPrice === "number"
          ? {
              customAskingPrice: itemOv.customPrice,
              pricing: {
                ...shop.pricing,
                recommendedFloor: itemOv.customPrice,
              },
            }
          : {}),
        ...(typeof itemOv?.outOfStock === "boolean"
          ? { outOfStock: itemOv.outOfStock }
          : {}),
      };
    });
  }, [
    customShopListings,
    shops,
    removedIdsSet,
    storeOverrides,
    itemOverrides,
  ]);

  const verticalArtworks = useMemo(() => {
    const base = allMarketplaceShops.slice(0, 12);
    if (base.length === 0) return [];
    const offset = ((verticalStep % base.length) + base.length) % base.length;
    return [...base.slice(offset), ...base.slice(0, offset)];
  }, [allMarketplaceShops, verticalStep]);

  // Build unique Store-level cards for the Horizontal Auto-Moving Shops Slider
  const horizontalShops = useMemo(() => {
    const seededIds = new Set(activeSeededStores.map((s) => s.id));
    const seededStoreCards = activeSeededStores
      .filter((store) => !storeOverrides[store.id]?.paused)
      .map((store) => {
      const activeArts = store.artworks.filter(
        (a) => !itemOverrides[a.id]?.removed
      );
      const primaryFromMarket =
        allMarketplaceShops.find((m) => m.sellerId === store.id) ??
        activeArts[0] ??
        store.artworks[0];
      const loc = store.localizedShop?.[language];
      const ov = storeOverrides[store.id];
      return {
        primaryListing: primaryFromMarket,
        storeId: store.id,
        shopName: ov?.storeName || loc?.shopName || store.shopName,
        artisanName: ov?.fullName || loc?.artisanName || store.artisanName,
        villageState: ov?.location || loc?.villageState || store.villageState,
        materialSpecialty:
          ov?.workPieceName || loc?.materialSpecialty || store.materialSpecialty,
        category: store.shopCategory,
        thumbnail: ov?.shopPhoto || store.shopThumbnail,
        artworkCount: activeArts.length,
        isCustomNew: false,
      };
    });

    const customCards = customShopListings
      .filter(
        (cs) =>
          (!cs.sellerId || !seededIds.has(cs.sellerId)) &&
          !storeOverrides[cs.sellerId ?? cs.id]?.paused
      )
      .map((cs) => {
        const copy = getLocalizedShopContent(cs, language);
        const storeKey = cs.sellerId ?? cs.id;
        const ov = storeOverrides[storeKey];
        const linkedCount = allMarketplaceShops.filter(
          (m) => m.sellerId === storeKey || m.id === cs.id
        ).length;
        return {
          primaryListing: cs,
          storeId: storeKey,
          shopName: ov?.storeName || copy.artisanName,
          artisanName: ov?.fullName || copy.artisanName,
          villageState: ov?.location || copy.stateLocation,
          materialSpecialty: ov?.workPieceName || copy.title,
          category: cs.shopCategory,
          thumbnail:
            ov?.shopPhoto ||
            cs.photos?.rawDataUrl ||
            cs.photos?.warmStudioDataUrl ||
            "/samples/terracotta-diya.jpg",
          artworkCount: Math.max(
            linkedCount,
            cs.workPiecePhotos?.length ?? 1
          ),
          isCustomNew: true,
        };
      });

    const combined = [...customCards, ...seededStoreCards];
    if (combined.length === 0) return [];
    const offset =
      ((horizontalStep % combined.length) + combined.length) % combined.length;
    return [...combined.slice(offset), ...combined.slice(0, offset)];
  }, [
    activeSeededStores,
    customShopListings,
    language,
    storeOverrides,
    itemOverrides,
    allMarketplaceShops,
    horizontalStep,
  ]);

  const popularCraftTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const shop of allMarketplaceShops) {
      for (const tg of shop.seoTags) {
        const clean = tg.trim();
        if (!clean || clean.length > 26) continue;
        counts.set(clean, (counts.get(clean) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 8)
      .map(([tag]) => tag);
  }, [allMarketplaceShops]);

  const filteredShops = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return allMarketplaceShops.filter((shop) => {
      if (fairVerifiedOnly && !shop.verifiedFairTrade) return false;
      if (activeCategory !== "all") {
        const cats =
          shop.categories && shop.categories.length > 0
            ? shop.categories
            : [shop.shopCategory];
        if (!cats.includes(activeCategory)) return false;
      }

      if (activeTag !== "all") {
        const needle = activeTag.toLowerCase();
        const tagMatch =
          shop.seoTags.some((tg) => tg.toLowerCase() === needle) ||
          shop.materialsDetected.some((m) => m.toLowerCase().includes(needle));
        if (!tagMatch) return false;
      }

      const price = shop.customAskingPrice ?? shop.pricing.recommendedFloor;
      if (priceFilter === "under1000" && price >= 1000) return false;
      if (priceFilter === "1000to2500" && (price < 1000 || price > 2500)) {
        return false;
      }
      if (priceFilter === "above2500" && price <= 2500) return false;

      if (!q) return true;

      const localized = getLocalizedShopContent(shop, language);
      const haystack = [
        shop.productTitle,
        shop.artisanName,
        shop.cluster,
        shop.stateLocation,
        shop.category,
        localized.title,
        localized.description,
        localized.artisanName,
        localized.stateLocation,
        ...shop.materialsDetected,
        ...shop.seoTags,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [
    allMarketplaceShops,
    searchQuery,
    activeCategory,
    activeTag,
    priceFilter,
    fairVerifiedOnly,
    language,
  ]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      activeCategory !== "all" ||
      activeTag !== "all" ||
      priceFilter !== "all" ||
      !fairVerifiedOnly
  );

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
    setActiveTag("all");
    setPriceFilter("all");
    setFairVerifiedOnly(true);
  };

  const selectedShop =
    selectedShopState &&
    !removedIdsSet.has(selectedShopState.id) &&
    (!selectedShopState.sellerId ||
      !removedIdsSet.has(selectedShopState.sellerId))
      ? selectedShopState
      : null;

  const selectedShopCopy = selectedShop
    ? getLocalizedShopContent(selectedShop, language)
    : null;

  const selectedStoreInfo = selectedShop?.sellerId
    ? activeSeededStores.find((st) => st.id === selectedShop.sellerId)
    : undefined;

  const selectedStoreArtworks = useMemo(() => {
    if (!selectedShop) return [];
    if (selectedStoreInfo) return selectedStoreInfo.artworks;
    if (!selectedShop.sellerId) return [selectedShop];
    const siblings = allMarketplaceShops.filter(
      (item) => item.sellerId === selectedShop.sellerId
    );
    return siblings.length > 0 ? siblings : [selectedShop];
  }, [selectedShop, selectedStoreInfo, allMarketplaceShops]);

  const selectedUnitPrice = selectedShop
    ? selectedShop.customAskingPrice ?? selectedShop.pricing.recommendedFloor
    : 0;

  const selectedWhatsappHref =
    selectedShop && selectedShopCopy
      ? `https://wa.me/${
          selectedShop.artisanPhone || "919876543210"
        }?text=${encodeURIComponent(
          `Namaste ${selectedShopCopy.artisanName}! I would like to inquire about "${selectedShopCopy.title}" (${formatInr(
            selectedUnitPrice
          )}) on KalaSetu Shops.`
        )}`
      : "#";

  const renderVerticalArtworkCard = (
    shop: ShopListing,
    keyPrefix: string,
    isDecorativeClone = false
  ) => {
    const copy = getLocalizedShopContent(shop, language);
    const photoSrc =
      shop.photos?.warmStudioDataUrl ||
      shop.photos?.whiteCatalogDataUrl ||
      shop.photos?.rawDataUrl ||
      "/samples/terracotta-diya.jpg";
    const cardPrice = shop.customAskingPrice ?? shop.pricing.recommendedFloor;

    return (
      <div
        key={`${keyPrefix}-${shop.id}`}
        className="flex items-center gap-3.5 rounded-2xl border border-[#e2c48d]/25 bg-[#141312]/90 p-3 backdrop-blur-md transition-colors hover:border-[#f08046]/60"
      >
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#1c1a18]">
          <CraftImage
            src={photoSrc}
            alt={copy.title}
            fill
            sizes="80px"
            lowData={lowDataMode}
            fallbackLabel={copy.title}
            className="object-cover"
          />
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[11px] font-medium text-[#e2c48d]">
              {copy.artisanName}
            </span>
            <span className="font-display text-base font-bold text-[#faf7f2] shrink-0">
              {formatInr(cardPrice)}
            </span>
          </div>

          <h4 className="line-clamp-2 font-display text-sm sm:text-[15px] font-semibold leading-snug text-[#faf7f2]">
            {copy.title}
          </h4>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <Link
              href={`/place-order?item=${encodeURIComponent(shop.id)}`}
              tabIndex={isDecorativeClone ? -1 : undefined}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-3 text-[11px] font-bold text-[#141312] hover:brightness-105"
            >
              <ShoppingBag className="h-3 w-3" />
              {t.sliders.placeOrder}
            </Link>
            <button
              type="button"
              tabIndex={isDecorativeClone ? -1 : undefined}
              onClick={() => setSelectedShop(shop)}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 text-[11px] font-medium text-[#faf7f2]/85 hover:border-[#e2c48d]/45"
            >
              {t.sliders.viewArtwork}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderHorizontalShopCard = (
    card: (typeof horizontalShops)[number],
    keyPrefix: string,
    isDecorativeClone = false
  ) => {
    return (
      <div
        key={`${keyPrefix}-${card.storeId}`}
        className={`w-[295px] sm:w-[320px] shrink-0 overflow-hidden rounded-2xl border bg-[#1c1a18]/90 backdrop-blur-md transition-colors flex flex-col justify-between ${
          card.isCustomNew
            ? "border-[#f08046]/65 ring-1 ring-[#f08046]/30"
            : "border-[#e2c48d]/25 hover:border-[#e2c48d]/55"
        }`}
      >
        <div className="relative h-40 w-full bg-[#141312] overflow-hidden">
          <CraftImage
            src={card.thumbnail}
            alt={card.shopName}
            fill
            sizes="320px"
            lowData={lowDataMode}
            fallbackLabel={card.shopName}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-[#141312]/25 to-transparent" />
          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#141312]/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#e2c48d] border border-[#e2c48d]/30 backdrop-blur-md">
              <Store className="h-3 w-3 text-[#f08046]" />
              {card.isCustomNew
                ? t.sliders.customStoreBadge
                : t.shops.categories[card.category]}
            </span>
            <span className="rounded-full bg-[#141312]/85 border border-white/15 px-2 py-0.5 text-[10px] font-bold text-[#faf7f2]">
              {card.artworkCount} {t.sliders.artworksCountSuffix}
            </span>
          </div>
          <div className="absolute bottom-2.5 left-3 right-3">
            <h4 className="truncate font-display text-lg font-semibold text-[#faf7f2]">
              {card.shopName}
            </h4>
            <p className="flex items-center gap-1 truncate text-[11px] text-[#e2c48d]">
              <MapPin className="h-3 w-3 shrink-0 text-[#f08046]" />
              {card.villageState}
            </p>
          </div>
        </div>

        <div className="p-3.5 space-y-3">
          <div className="space-y-0.5">
            <p className="truncate text-xs font-semibold text-[#faf7f2]/90">
              {card.artisanName}
            </p>
            <p className="truncate text-[11px] text-[#e2c48d]/85">
              {card.materialSpecialty}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              tabIndex={isDecorativeClone ? -1 : undefined}
              onClick={() => setSelectedShop(card.primaryListing)}
              className="min-h-[38px] flex-1 rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-3 text-xs font-bold text-[#141312] hover:brightness-105 flex items-center justify-center gap-1 cursor-pointer"
            >
              {t.sliders.visitShop}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <Link
              href={`/place-order?item=${encodeURIComponent(
                card.primaryListing.id
              )}`}
              tabIndex={isDecorativeClone ? -1 : undefined}
              className="min-h-[38px] rounded-xl border border-[#e2c48d]/35 bg-[#141312]/80 px-3 text-xs font-semibold text-[#e2c48d] hover:bg-[#e2c48d]/15 flex items-center justify-center"
            >
              {t.sliders.placeOrder}
            </Link>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12 space-y-10">
      {/* Buyers Hero + Vertical Auto-Moving Artworks Slider */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e2c48d]/30 bg-[#1c1a18]/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#e2c48d] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#f08046]" />
              {t.sliders.heroEyebrow}
            </div>
            {lowDataMode && (
              <div
                data-testid="marketplace-low-data-pill"
                title={t.sliders.lowDataTradeoffHint}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f08046]/50 bg-[#f08046]/15 px-3 py-1.5 text-[11px] font-semibold text-[#f08046] backdrop-blur-md"
              >
                <Cpu className="h-3.5 w-3.5 shrink-0" />
                <span>{t.sliders.lowDataTradeoffHint}</span>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#faf7f2] leading-[1.08]">
              {t.sliders.heroHeadlineStart}{" "}
              <span className="bg-gradient-to-r from-[#f08046] to-[#e2c48d] bg-clip-text text-transparent">
                {t.sliders.heroHeadlineAccent}
              </span>
            </h1>

            <div
              data-testid="hero-value-prop"
              className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-[#e2c48d]/30 bg-[#141312]/80 px-3.5 py-2 text-[11px] sm:text-xs font-semibold text-[#e2c48d] backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#f08046]" />
              <span>{t.sliders.heroValueProp}</span>
            </div>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[#faf7f2]/80 max-w-xl">
            {t.sliders.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#marketplace-browse"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-6 text-sm font-bold text-[#141312] shadow-lg shadow-[#f08046]/25 hover:brightness-105"
            >
              <ShoppingBag className="h-4 w-4" />
              {t.nav.tabShops}
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onSwitchToStudio}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#e2c48d]/35 bg-[#1c1a18]/85 px-5 text-xs font-semibold text-[#faf7f2] backdrop-blur-md hover:border-[#f08046]"
            >
              <Store className="h-4 w-4 text-[#f08046]" />
              {t.nav.tabStudio}
            </button>
          </div>
        </div>

        {/* Slider 1: Vertical Auto-Moving Artworks Slider */}
        <div
          data-testid="vertical-artworks-slider"
          className="lg:col-span-6 rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/80 p-4 sm:p-5 backdrop-blur-md shadow-2xl space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#faf7f2]">
                {t.sliders.verticalTitle}
              </h2>
              <p className="text-[11px] text-[#faf7f2]/65">
                {t.sliders.verticalSubtitle}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label={t.shops.sliderPrev}
                onClick={() => {
                  setVerticalPaused(true);
                  setVerticalStep((s) => s - 1);
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#141312]/80 text-[#faf7f2]/85 hover:border-[#e2c48d]/50"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={t.shops.sliderNext}
                onClick={() => {
                  setVerticalPaused(true);
                  setVerticalStep((s) => s + 1);
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#141312]/80 text-[#faf7f2]/85 hover:border-[#e2c48d]/50"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={
                  verticalPaused ? t.shops.sliderResume : t.shops.sliderPause
                }
                aria-pressed={verticalPaused}
                onClick={() => setVerticalPaused((p) => !p)}
                className="inline-flex h-8 items-center gap-1 rounded-full border border-[#e2c48d]/30 bg-[#141312]/80 px-2.5 text-[10px] font-semibold text-[#e2c48d] hover:border-[#f08046]"
              >
                {verticalPaused ? (
                  <Play className="h-3 w-3 text-[#f08046]" />
                ) : (
                  <PauseCircle className="h-3 w-3 text-[#f08046]" />
                )}
                <span className="hidden sm:inline">
                  {verticalPaused
                    ? t.shops.sliderResume
                    : t.shops.sliderPause}
                </span>
              </button>
            </div>
          </div>

          <div
            tabIndex={0}
            aria-label={t.sliders.verticalTitle}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                e.preventDefault();
                setVerticalPaused(true);
                setVerticalStep((s) => s + 1);
              } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                e.preventDefault();
                setVerticalPaused(true);
                setVerticalStep((s) => s - 1);
              }
            }}
            className="relative h-[476px] overflow-hidden rounded-2xl px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f08046]"
          >
            <div className="marquee-pause-on-hover">
              <div
                style={{
                  animationPlayState: verticalPaused ? "paused" : "running",
                }}
                className="animate-marquee-vertical flex flex-col gap-3 py-4"
              >
                <div className="flex flex-col gap-3">
                  {verticalArtworks.map((shop) =>
                    renderVerticalArtworkCard(shop, "v1", false)
                  )}
                </div>
                <div aria-hidden="true" className="flex flex-col gap-3">
                  {verticalArtworks.map((shop) =>
                    renderVerticalArtworkCard(shop, "v2", true)
                  )}
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-3.5 bg-gradient-to-b from-[#1c1a18]/75 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#1c1a18]/80 to-transparent" />
          </div>
        </div>
      </div>

      {/* Slider 2: Auto-Moving Shops Slider */}
      <div
        data-testid="horizontal-shops-slider"
        className="rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/75 p-4 sm:p-6 backdrop-blur-md shadow-xl space-y-4 overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#f08046]">
              <Store className="h-3.5 w-3.5" />
              {t.shops.eyebrow}
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#faf7f2]">
              {t.sliders.shopsTitle}
            </h2>
            <p className="text-xs text-[#faf7f2]/70">
              {t.sliders.shopsSubtitle}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label={t.shops.sliderPrev}
              onClick={() => {
                setHorizontalPaused(true);
                setHorizontalStep((s) => s - 1);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#141312]/80 text-[#faf7f2]/85 hover:border-[#e2c48d]/50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={t.shops.sliderNext}
              onClick={() => {
                setHorizontalPaused(true);
                setHorizontalStep((s) => s + 1);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#141312]/80 text-[#faf7f2]/85 hover:border-[#e2c48d]/50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={
                horizontalPaused ? t.shops.sliderResume : t.shops.sliderPause
              }
              aria-pressed={horizontalPaused}
              onClick={() => setHorizontalPaused((p) => !p)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#e2c48d]/30 bg-[#141312]/80 px-3 text-[11px] font-semibold text-[#e2c48d] hover:border-[#f08046]"
            >
              {horizontalPaused ? (
                <Play className="h-3.5 w-3.5 text-[#f08046]" />
              ) : (
                <PauseCircle className="h-3.5 w-3.5 text-[#f08046]" />
              )}
              <span>
                {horizontalPaused
                  ? t.shops.sliderResume
                  : t.shops.sliderPause}
              </span>
            </button>
          </div>
        </div>

        <div
          tabIndex={0}
          aria-label={t.sliders.shopsTitle}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              setHorizontalPaused(true);
              setHorizontalStep((s) => s + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              setHorizontalPaused(true);
              setHorizontalStep((s) => s - 1);
            }
          }}
          className="overflow-hidden p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f08046] rounded-2xl"
        >
          <div className="marquee-pause-on-hover">
            <div
              style={{
                animationPlayState: horizontalPaused ? "paused" : "running",
              }}
              className="animate-marquee-horizontal flex w-max gap-4"
            >
              <div className="flex gap-4">
                {horizontalShops.map((shop) =>
                  renderHorizontalShopCard(shop, "h1", false)
                )}
              </div>
              <div aria-hidden="true" className="flex gap-4">
                {horizontalShops.map((shop) =>
                  renderHorizontalShopCard(shop, "h2", true)
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How Direct Orders Work Trust Strip */}
      <DirectOrderTrustStrip />

      {/* Just Published Banner */}
      {justPublishedId && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-[#f08046]/50 bg-gradient-to-r from-[#f08046]/20 via-[#1c1a18]/90 to-[#e2c48d]/20 p-4 sm:p-5 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#f08046] mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-[#faf7f2]">
                {t.shops.publishedToastTitle}
              </h3>
              <p className="text-xs text-[#faf7f2]/75">
                {t.shops.publishedToastDesc}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onSwitchToStudio}
            className="min-h-[42px] shrink-0 rounded-xl border border-[#e2c48d]/40 bg-[#141312]/80 px-4 text-xs font-semibold text-[#e2c48d] hover:bg-[#e2c48d]/15"
          >
            {t.storefront.backToStudio}
          </button>
        </motion.div>
      )}

      {/* Search & Discovery Section Header */}
      <div id="marketplace-browse" className="space-y-4 pt-2">
        <div className="text-center space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#faf7f2]">
            {t.shops.headlineStart}{" "}
            <span className="text-[#f08046]">{t.shops.headlineHighlight}</span>
          </h2>
          <p className="text-sm text-[#faf7f2]/75 max-w-2xl mx-auto">
            {t.shops.subtitle}
          </p>
        </div>

        <div className="rounded-3xl border border-[#e2c48d]/20 bg-[#1c1a18]/80 p-4 sm:p-6 backdrop-blur-md space-y-4 shadow-xl">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#e2c48d]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.shops.searchPlaceholder}
                aria-label={t.shops.searchPlaceholder}
                className="min-h-[50px] w-full rounded-2xl border border-white/15 bg-[#141312]/85 pl-11 pr-20 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/45 focus:border-[#f08046] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-[#faf7f2]/80 hover:bg-white/20"
                >
                  {t.shops.clearSearch}
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFairVerifiedOnly((prev) => !prev)}
                className={`min-h-[46px] rounded-xl px-3.5 text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                  fairVerifiedOnly
                    ? "border-[#e2c48d] bg-[#e2c48d]/15 text-[#e2c48d]"
                    : "border-white/15 bg-[#141312]/70 text-[#faf7f2]/65 hover:text-[#faf7f2]"
                }`}
              >
                <ShieldCheck className="h-4 w-4 text-[#f08046]" />
                {t.shops.fairVerifiedOnly}
              </button>

              <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#141312]/80 px-3 min-h-[46px]">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#f08046]" />
                <select
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
                  aria-label="Filter by price range"
                  className="bg-transparent text-xs font-semibold text-[#faf7f2] focus:outline-none cursor-pointer"
                >
                  <option value="all" className="bg-[#1c1a18] text-[#faf7f2]">
                    {t.shops.priceAll}
                  </option>
                  <option
                    value="under1000"
                    className="bg-[#1c1a18] text-[#faf7f2]"
                  >
                    {t.shops.priceUnder1000}
                  </option>
                  <option
                    value="1000to2500"
                    className="bg-[#1c1a18] text-[#faf7f2]"
                  >
                    {t.shops.price1000to2500}
                  </option>
                  <option
                    value="above2500"
                    className="bg-[#1c1a18] text-[#faf7f2]"
                  >
                    {t.shops.priceAbove2500}
                  </option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORY_ORDER.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  data-testid={`category-chip-${cat}`}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all border ${
                    active
                      ? "border-[#f08046] bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312] shadow-md"
                      : "border-white/15 bg-[#141312]/70 text-[#faf7f2]/80 hover:border-[#e2c48d]/45 hover:text-[#faf7f2]"
                  }`}
                >
                  {t.shops.categories[cat]}
                </button>
              );
            })}
          </div>

          {/* Popular Multi-Tag Craft Filter Chips */}
          {popularCraftTags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-white/10">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#e2c48d] mr-1">
                <Tag className="h-3 w-3 text-[#f08046]" />
                {t.shops.quickTagHeading}:
              </span>
              {popularCraftTags.map((tagLabel) => {
                const selected = activeTag === tagLabel;
                return (
                  <button
                    key={tagLabel}
                    type="button"
                    onClick={() =>
                      setActiveTag((prev) =>
                        prev === tagLabel ? "all" : tagLabel
                      )
                    }
                    className={`min-h-[30px] rounded-full border px-2.5 text-[11px] font-medium transition-colors ${
                      selected
                        ? "border-[#f08046] bg-[#f08046]/20 text-[#f08046]"
                        : "border-white/10 bg-[#141312]/70 text-[#faf7f2]/70 hover:border-[#e2c48d]/40 hover:text-[#faf7f2]"
                    }`}
                  >
                    #{tagLabel}
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Filter Chips + Dynamic Count + Clear All */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#faf7f2]/65 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span data-testid="listings-count">
                {t.shops.showingPrefix}{" "}
                <strong className="text-[#e2c48d]">{filteredShops.length}</strong>{" "}
                {t.shops.showingSuffix}
              </span>

              {hasActiveFilters && (
                <div
                  data-testid="active-filter-chips"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  <span className="text-[11px] text-[#faf7f2]/50">
                    {t.shops.activeFiltersLabel}:
                  </span>
                  {searchQuery.trim() && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="inline-flex items-center gap-1 rounded-full border border-[#e2c48d]/35 bg-[#141312] px-2.5 py-0.5 text-[11px] font-medium text-[#e2c48d] hover:border-[#f08046]"
                    >
                      {t.shops.tagChipSearchPrefix}: &ldquo;{searchQuery.trim()}&rdquo;
                      <X className="h-3 w-3" />
                    </button>
                  )}
                  {activeCategory !== "all" && (
                    <button
                      type="button"
                      onClick={() => setActiveCategory("all")}
                      className="inline-flex items-center gap-1 rounded-full border border-[#e2c48d]/35 bg-[#141312] px-2.5 py-0.5 text-[11px] font-medium text-[#e2c48d] hover:border-[#f08046]"
                    >
                      {t.shops.tagChipCategoryPrefix}:{" "}
                      {t.shops.categories[activeCategory]}
                      <X className="h-3 w-3" />
                    </button>
                  )}
                  {activeTag !== "all" && (
                    <button
                      type="button"
                      onClick={() => setActiveTag("all")}
                      className="inline-flex items-center gap-1 rounded-full border border-[#e2c48d]/35 bg-[#141312] px-2.5 py-0.5 text-[11px] font-medium text-[#e2c48d] hover:border-[#f08046]"
                    >
                      {t.shops.tagChipTagPrefix}: #{activeTag}
                      <X className="h-3 w-3" />
                    </button>
                  )}
                  {priceFilter !== "all" && (
                    <button
                      type="button"
                      onClick={() => setPriceFilter("all")}
                      className="inline-flex items-center gap-1 rounded-full border border-[#e2c48d]/35 bg-[#141312] px-2.5 py-0.5 text-[11px] font-medium text-[#e2c48d] hover:border-[#f08046]"
                    >
                      {t.shops.tagChipPricePrefix}:{" "}
                      {priceFilter === "under1000"
                        ? t.shops.priceUnder1000
                        : priceFilter === "1000to2500"
                        ? t.shops.price1000to2500
                        : t.shops.priceAbove2500}
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                data-testid="clear-all-filters"
                onClick={resetFilters}
                className="font-semibold text-[#f08046] hover:underline shrink-0"
              >
                {t.shops.clearAll}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Artworks & Shops Grid */}
      {filteredShops.length === 0 ? (
        <div className="rounded-3xl border border-[#e2c48d]/20 bg-[#1c1a18]/80 p-12 text-center backdrop-blur-md space-y-4">
          <Sparkles className="mx-auto h-8 w-8 text-[#f08046]" />
          <h3 className="font-display text-2xl font-semibold text-[#faf7f2]">
            {t.shops.noResultsTitle}
          </h3>
          <p className="text-sm text-[#faf7f2]/70">{t.shops.noResultsDesc}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[48px] rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-6 text-xs font-bold text-[#141312]"
          >
            {t.shops.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredShops.map((shop, idx) => {
            const copy = getLocalizedShopContent(shop, language);
            const photoSrc =
              shop.photos?.warmStudioDataUrl ||
              shop.photos?.whiteCatalogDataUrl ||
              shop.photos?.rawDataUrl ||
              "/samples/terracotta-diya.jpg";
            const cardPrice =
              shop.customAskingPrice ?? shop.pricing.recommendedFloor;

            return (
              <motion.article
                key={shop.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-[#1c1a18]/85 backdrop-blur-md transition-all hover:-translate-y-1 shadow-xl ${
                  shop.isNew
                    ? "border-[#f08046]/65 ring-1 ring-[#f08046]/35"
                    : "border-[#e2c48d]/20 hover:border-[#e2c48d]/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedShop(shop)}
                  className="relative aspect-square w-full overflow-hidden bg-[#141312] text-left"
                >
                  <CraftImage
                    src={photoSrc}
                    alt={copy.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    lowData={lowDataMode}
                    fallbackLabel={copy.title}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-x-3 top-3 z-10 flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#141312]/85 px-2.5 py-1 text-[10px] font-semibold text-[#e2c48d] backdrop-blur-md border border-[#e2c48d]/30">
                      <BadgeCheck className="h-3 w-3 text-[#f08046]" />
                      {t.shops.badgeFairVerified}
                    </span>
                    {shop.isNew && (
                      <span className="rounded-full bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-[#141312] shadow-md">
                        {t.shops.badgeNew}
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1.5">
                    <span className="rounded-full bg-[#141312]/80 px-3 py-1 text-[11px] font-medium text-[#faf7f2] backdrop-blur-md border border-white/10">
                      {t.shops.categories[shop.shopCategory]}
                    </span>
                    {shop.outOfStock && (
                      <span className="rounded-full bg-red-500/85 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
                        {t.yourStore.outOfStockLabel}
                      </span>
                    )}
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#e2c48d]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#f08046]" />
                      <span className="truncate">{copy.stateLocation}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold leading-snug text-[#faf7f2] line-clamp-2">
                      {copy.title}
                    </h3>

                    <p className="text-xs font-medium text-[#faf7f2]/70 truncate">
                      {copy.artisanName}
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-white/10 pt-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-2xl font-bold text-[#faf7f2]">
                        {formatInr(cardPrice)}
                      </span>
                      <span className="text-[11px] font-medium text-[#e2c48d]">
                        {t.storefront.directBadge}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/place-order?item=${encodeURIComponent(shop.id)}`}
                        className="min-h-[46px] flex-1 rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-4 text-xs font-bold text-[#141312] hover:brightness-105 flex items-center justify-center gap-1.5"
                      >
                        <ShoppingBag className="h-4 w-4" />
                        {t.shops.placeOrder}
                      </Link>

                      <button
                        type="button"
                        onClick={() => setSelectedShop(shop)}
                        title={t.shops.quickPreview}
                        aria-label={`${t.shops.quickPreview}: ${copy.title}`}
                        className="min-h-[46px] rounded-xl border border-[#e2c48d]/30 bg-[#141312]/80 px-3 text-xs font-semibold text-[#e2c48d] hover:bg-[#e2c48d]/15 flex items-center justify-center gap-1"
                      >
                        {t.shops.quickPreview}
                      </button>

                      <Link
                        href={`/store/${shop.id}`}
                        title={t.shops.drawerFullPageCta}
                        aria-label={`${t.shops.drawerFullPageCta}: ${copy.title}`}
                        className="min-h-[46px] min-w-[42px] rounded-xl border border-white/15 bg-[#141312]/80 text-[#faf7f2]/80 hover:border-[#e2c48d]/45 flex items-center justify-center"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Full-Height Glassmorphic Storefront Detail Drawer */}
      <AnimatePresence>
        {selectedShop && selectedShopCopy && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedShop(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={selectedShopCopy.title}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#e2c48d]/25 bg-[#1c1a18]/95 p-5 sm:p-7 backdrop-blur-xl shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#e2c48d]">
                  <ShieldCheck className="h-4 w-4 text-[#f08046]" />
                  {t.shops.drawerTitle}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedShop(null)}
                  aria-label={t.shops.drawerClose}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#141312] text-[#faf7f2]/80 hover:text-[#faf7f2]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-6 flex-1">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#e2c48d]/25 bg-[#141312]">
                  <CraftImage
                    src={
                      selectedShop.photos?.warmStudioDataUrl ||
                      selectedShop.photos?.whiteCatalogDataUrl ||
                      selectedShop.photos?.rawDataUrl ||
                      "/samples/terracotta-diya.jpg"
                    }
                    alt={selectedShopCopy.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 520px"
                    lowData={lowDataMode}
                    fallbackLabel={selectedShopCopy.title}
                    className="object-cover"
                  />
                  {selectedShop.isNew && (
                    <span className="absolute top-3 right-3 z-10 rounded-full bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-3 py-1 text-xs font-extrabold text-[#141312]">
                      {t.shops.badgeNew}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f08046]/15 px-3 py-1 text-xs font-semibold text-[#f08046]">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      {t.shops.badgeFairVerified}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#e2c48d]">
                      <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                      {selectedShopCopy.stateLocation}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#faf7f2]">
                    {selectedShopCopy.title}
                  </h3>
                  <p className="text-sm font-medium text-[#faf7f2]/75">
                    {selectedShopCopy.artisanName}
                  </p>
                </div>

                {/* Direct Price & Place Order CTA + AI Fair-Pricing Co-Pilot Drawer */}
                <div className="rounded-2xl border border-[#e2c48d]/25 bg-[#141312]/90 p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#e2c48d]">
                      {t.storefront.directBadge}
                    </p>
                    <p className="font-display text-3xl font-bold text-[#faf7f2]">
                      {formatInr(selectedUnitPrice)}
                    </p>
                  </div>
                  <Link
                    href={`/place-order?item=${encodeURIComponent(
                      selectedShop.id
                    )}`}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-5 text-sm font-bold text-[#141312] hover:brightness-105"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    {t.shops.placeOrder}
                  </Link>
                </div>

                <FairPricingTransparencyCard
                  pricing={selectedShop.pricing}
                  estimatedLaborHours={selectedShop.estimatedLaborHours}
                  mode={selectedShop.mode}
                  askingPrice={selectedUnitPrice}
                  collapsible
                  defaultOpen
                />

                {selectedShopCopy.aiReview && (
                  <div
                    data-testid="ai-review-card"
                    className="rounded-2xl border border-[#e2c48d]/30 bg-gradient-to-br from-[#f08046]/12 via-[#141312]/90 to-[#e2c48d]/10 p-4 space-y-2"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e2c48d]">
                      <Sparkles className="h-3.5 w-3.5 text-[#f08046] shrink-0" />
                      <span>{t.shops.aiReviewHeading}</span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#faf7f2]/88">
                      {selectedShopCopy.aiReview}
                    </p>
                  </div>
                )}

                <DirectOrderTrustStrip compact />

                {/* Workplace & Work Pieces Gallery (for seller-registered stores) */}
                {(selectedShop.workplacePhoto ||
                  (selectedShop.workPiecePhotos &&
                    selectedShop.workPiecePhotos.length > 0)) && (
                  <div className="space-y-3 rounded-2xl border border-white/10 bg-[#141312]/70 p-4">
                    {selectedShop.workplacePhoto && (
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#e2c48d]">
                          {t.sliders.workplacePhotoLabel}
                        </p>
                        <div className="relative h-36 w-full overflow-hidden rounded-xl border border-white/10">
                          <CraftImage
                            src={selectedShop.workplacePhoto}
                            alt={t.sliders.workplacePhotoLabel}
                            fill
                            sizes="480px"
                            lowData={lowDataMode}
                            className="object-cover"
                          />
                        </div>
                      </div>
                    )}

                    {selectedShop.workPiecePhotos &&
                      selectedShop.workPiecePhotos.length > 0 && (
                        <div className="space-y-1.5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#e2c48d]">
                            {t.sliders.workPiecesLabel}
                          </p>
                          <div className="grid grid-cols-3 gap-2">
                            {selectedShop.workPiecePhotos.map((src, i) => (
                              <div
                                key={`${selectedShop.id}-wp-${i}`}
                                className="relative aspect-square overflow-hidden rounded-lg border border-white/10"
                              >
                                <CraftImage
                                  src={src}
                                  alt={`${selectedShopCopy.title} ${i + 1}`}
                                  fill
                                  sizes="150px"
                                  lowData={lowDataMode}
                                  className="object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                  </div>
                )}

                {/* All 2–3 Handmade Artworks from this Artisan Shop */}
                {selectedStoreArtworks.length > 1 && (
                  <div className="space-y-3 rounded-2xl border border-[#e2c48d]/20 bg-[#141312]/80 p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#e2c48d]">
                      {t.sliders.storeArtworksHeading} ({selectedStoreArtworks.length})
                    </h4>
                    <div className="space-y-2.5">
                      {selectedStoreArtworks.map((artItem) => {
                        const artCopy = getLocalizedShopContent(
                          artItem,
                          language
                        );
                        const artPrice =
                          artItem.customAskingPrice ??
                          artItem.pricing.recommendedFloor;
                        const activeItem = artItem.id === selectedShop.id;
                        return (
                          <div
                            key={`drawer-art-${artItem.id}`}
                            className={`flex items-center gap-3 rounded-xl border p-2.5 transition-colors ${
                              activeItem
                                ? "border-[#f08046] bg-[#f08046]/10"
                                : "border-white/10 bg-[#1c1a18]/75"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedShop(artItem)}
                              className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-white/10"
                            >
                              <CraftImage
                                src={
                                  artItem.photos?.warmStudioDataUrl ||
                                  "/samples/terracotta-diya.jpg"
                                }
                                alt={artCopy.title}
                                fill
                                sizes="56px"
                                lowData={lowDataMode}
                                fallbackLabel={artCopy.title}
                                className="object-cover"
                              />
                            </button>
                            <div className="min-w-0 flex-1">
                              <button
                                type="button"
                                onClick={() => setSelectedShop(artItem)}
                                className="block w-full truncate text-left text-xs font-bold text-[#faf7f2] hover:text-[#e2c48d]"
                              >
                                {artCopy.title}
                              </button>
                              <p className="font-mono text-xs font-semibold text-[#e2c48d]">
                                {formatInr(artPrice)}
                              </p>
                            </div>
                            <Link
                              href={`/place-order?item=${encodeURIComponent(
                                artItem.id
                              )}`}
                              className="shrink-0 rounded-lg bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-3 py-1.5 text-[11px] font-bold text-[#141312]"
                            >
                              {t.sliders.placeOrder}
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#e2c48d]">
                    {t.shops.drawerStoryHeading}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#faf7f2]/85">
                    {selectedShopCopy.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#e2c48d]">
                    {t.shops.drawerMaterialsHeading}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedShop.materialsDetected.map((mat) => (
                      <span
                        key={mat}
                        className="rounded-full border border-white/15 bg-[#141312] px-3 py-1 text-xs text-[#faf7f2]/80"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-4">
                <Link
                  href={`/place-order?item=${encodeURIComponent(
                    selectedShop.id
                  )}`}
                  className="min-h-[52px] w-full rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-4 text-sm font-bold text-[#141312] flex items-center justify-center gap-2 shadow-lg hover:brightness-105"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {t.shops.placeOrder}
                </Link>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={selectedWhatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[48px] rounded-xl bg-[#25D366]/15 border border-[#25D366]/45 px-4 text-xs font-semibold text-[#faf7f2] flex items-center justify-center gap-2 hover:bg-[#25D366]/25"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    {t.shops.drawerWhatsappCta}
                  </a>

                  <Link
                    href={`/store/${selectedShop.id}`}
                    className="min-h-[48px] rounded-xl border border-[#e2c48d]/35 bg-[#141312] px-4 text-xs font-semibold text-[#e2c48d] flex items-center justify-center gap-2 hover:bg-[#e2c48d]/15"
                  >
                    {t.shops.drawerFullPageCta}
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
