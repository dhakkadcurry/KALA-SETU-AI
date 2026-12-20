"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  Coins,
  Cpu,
  CreditCard,
  Edit3,
  Eye,
  HeartHandshake,
  IndianRupee,
  Lock,
  MapPin,
  Package,
  PackageCheck,
  PauseCircle,
  Pencil,
  Phone,
  PlayCircle,
  PlusCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Trash2,
  TrendingDown,
  TrendingUp,
  Truck,
  Upload,
  User,
  Volume2,
  VolumeX,
  Wand2,
  X,
} from "lucide-react";
import CraftImage from "./CraftImage";
import Handicrafts3DScene from "./Handicrafts3DScene";
import Navbar from "./Navbar";
import { useLanguage } from "@/context/LanguageContext";
import { SEEDED_SHOP_STORES } from "@/data/sample_shops";
import { INDIAN_STATES_AND_UTS } from "@/data/indian_states";
import {
  pushFlashToast,
  removeSellerStoreAndAccount,
  setOrderTrackingStep,
  simulateDemoOrderForSeller,
  updateSellerStoreDetails,
  updateStoreItemOverride,
  useSellerProfile,
  useSellerStoreOverrides,
  useSellerOrders,
  useStoreItemOverrides,
} from "@/lib/authStore";
import { useLowDataMode } from "@/lib/preferences";
import { formatInr, normalizeIndianPhone } from "@/lib/pricing";
import {
  AnalyticsTimeframe,
  SalesChartPoint,
  computeSellerAnalytics,
} from "@/lib/sellerAnalytics";
import {
  sellerProfileToShopListing,
  usePublishedShops,
} from "@/lib/storefront";
import { compressImageToDataUrl } from "@/lib/studioPhoto";
import { ShopListing, SupportedLanguage } from "@/lib/types";

type OrdersFilterTab = "pending" | "completed" | "all";

const CHART_LABEL_MAPS: Record<
  Exclude<SupportedLanguage, "en">,
  Record<string, string>
> = {
  gu: {
    Mon: "સોમ",
    Tue: "મંગળ",
    Wed: "બુધ",
    Thu: "ગુરુ",
    Fri: "શુક્ર",
    Sat: "શનિ",
    Sun: "રવિ",
    "Wk 1": "અઠ. ૧",
    "Wk 2": "અઠ. ૨",
    "Wk 3": "અઠ. ૩",
    "Wk 4": "અઠ. ૪",
    Jan: "જાન્યુ",
    Feb: "ફેબ્રુ",
    Mar: "માર્ચ",
    Apr: "એપ્રિલ",
    May: "મે",
    Jun: "જૂન",
    Jul: "જુલાઈ",
    Aug: "ઓગસ્ટ",
    Sep: "સપ્ટે",
    Oct: "ઓક્ટો",
    Nov: "નવે",
    Dec: "ડિસે",
  },
  hi: {
    Mon: "सोम",
    Tue: "मंगल",
    Wed: "बुध",
    Thu: "गुरु",
    Fri: "शुक्र",
    Sat: "शनि",
    Sun: "रवि",
    "Wk 1": "सप्ताह 1",
    "Wk 2": "सप्ताह 2",
    "Wk 3": "सप्ताह 3",
    "Wk 4": "सप्ताह 4",
    Jan: "जन",
    Feb: "फर",
    Mar: "मार्च",
    Apr: "अप्रैल",
    May: "मई",
    Jun: "जून",
    Jul: "जुलाई",
    Aug: "अग",
    Sep: "सित",
    Oct: "अक्टू",
    Nov: "नव",
    Dec: "दिस",
  },
  bn: {
    Mon: "সোম",
    Tue: "মঙ্গল",
    Wed: "বুধ",
    Thu: "বৃহঃ",
    Fri: "শুক্র",
    Sat: "শনি",
    Sun: "রবি",
    "Wk 1": "সপ্তাহ ১",
    "Wk 2": "সপ্তাহ ২",
    "Wk 3": "সপ্তাহ ৩",
    "Wk 4": "সপ্তাহ ৪",
    Jan: "জানু",
    Feb: "ফেব",
    Mar: "মার্চ",
    Apr: "এপ্রিল",
    May: "মে",
    Jun: "জুন",
    Jul: "জুলাই",
    Aug: "আগ",
    Sep: "সেপ্টে",
    Oct: "অক্টো",
    Nov: "নভে",
    Dec: "ডিসে",
  },
  mr: {
    Mon: "सोम",
    Tue: "मंगळ",
    Wed: "बुध",
    Thu: "गुरु",
    Fri: "शुक्र",
    Sat: "शनि",
    Sun: "रवि",
    "Wk 1": "आठ. १",
    "Wk 2": "आठ. २",
    "Wk 3": "आठ. ३",
    "Wk 4": "आठ. ४",
    Jan: "जाने",
    Feb: "फेब्रु",
    Mar: "मार्च",
    Apr: "एप्रिल",
    May: "मे",
    Jun: "जून",
    Jul: "जुलै",
    Aug: "ऑगस्ट",
    Sep: "सप्टें",
    Oct: "ऑक्टो",
    Nov: "नोव्हें",
    Dec: "डिसें",
  },
  ta: {
    Mon: "திங்",
    Tue: "செவ்",
    Wed: "புத",
    Thu: "வியா",
    Fri: "வெள்",
    Sat: "சனி",
    Sun: "ஞாயி",
    "Wk 1": "வாரம் 1",
    "Wk 2": "வாரம் 2",
    "Wk 3": "வாரம் 3",
    "Wk 4": "வாரம் 4",
    Jan: "ஜன",
    Feb: "பிப்",
    Mar: "மார்ச்",
    Apr: "ஏப்",
    May: "மே",
    Jun: "ஜூன்",
    Jul: "ஜூலை",
    Aug: "ஆக",
    Sep: "செப்",
    Oct: "அக்",
    Nov: "நவ",
    Dec: "டிச",
  },
};

function localizeChartLabel(label: string, language: SupportedLanguage): string {
  if (language === "en") return label;
  return CHART_LABEL_MAPS[language]?.[label] ?? label;
}

function getLocalizedTitle(item: ShopListing, language: SupportedLanguage): string {
  return (
    item.localizedMeta?.[language]?.title ??
    item.translations.byLanguage?.[language]?.title ??
    (language === "hi"
      ? item.translations.hi.title
      : item.translations.en.title) ??
    item.productTitle
  );
}

function buildSmoothSvgPath(points: { x: number; y: number }[]): {
  linePath: string;
  areaPath: string;
} {
  if (points.length === 0) return { linePath: "", areaPath: "" };
  if (points.length === 1) {
    const p = points[0];
    return {
      linePath: `M ${p.x} ${p.y}`,
      areaPath: `M ${p.x} 195 L ${p.x} ${p.y} L ${p.x} 195 Z`,
    };
  }

  let line = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midX = ((p0.x + p1.x) / 2).toFixed(1);
    line += ` C ${midX} ${p0.y.toFixed(1)}, ${midX} ${p1.y.toFixed(
      1
    )}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }

  const last = points[points.length - 1];
  const first = points[0];
  const area = `${line} L ${last.x.toFixed(1)} 195 L ${first.x.toFixed(
    1
  )} 195 Z`;
  return { linePath: line, areaPath: area };
}

function TrendBadge({
  pct,
  subLabel,
}: {
  pct: number;
  subLabel: string;
}) {
  const isPositive = pct >= 0;
  return (
    <div className="flex items-center gap-1.5 text-[11px]">
      <span
        className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-bold ${
          isPositive
            ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/35"
            : "bg-red-500/15 text-red-300 border border-red-400/35"
        }`}
      >
        {isPositive ? (
          <TrendingUp className="h-3 w-3" />
        ) : (
          <TrendingDown className="h-3 w-3" />
        )}
        {isPositive ? `▲ +${pct}%` : `▼ ${pct}%`}
      </span>
      <span className="text-[#faf7f2]/55 truncate">{subLabel}</span>
    </div>
  );
}

export default function SellerStoreDashboardClient() {
  const router = useRouter();
  const { language, langMeta, t } = useLanguage();
  const [lowDataMode] = useLowDataMode();
  const seller = useSellerProfile();
  const publishedShops = usePublishedShops();
  const storeOverrides = useSellerStoreOverrides();
  const itemOverrides = useStoreItemOverrides();

  const [timeframe, setTimeframe] = useState<AnalyticsTimeframe>("7d");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [ordersTab, setOrdersTab] = useState<OrdersFilterTab>("pending");
  const [openPriceCheckId, setOpenPriceCheckId] = useState<string | null>(null);
  const [isSpeakingInsight, setIsSpeakingInsight] = useState(false);
  const [confirmDeleteTypedName, setConfirmDeleteTypedName] = useState("");
  const isDemoControlsEnabled =
    process.env.NEXT_PUBLIC_ENABLE_DEMO_CONTROLS !== "false";

  const stopInsightSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeakingInsight(false);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [language]);

  useEffect(() => {
    if (!openPriceCheckId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPriceCheckId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openPriceCheckId]);

  // Quick Edit Item Price state
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [priceDraft, setPriceDraft] = useState<string>("");

  // Edit Shop Details Modal state
  const [editShopOpen, setEditShopOpen] = useState(false);
  const [editStoreName, setEditStoreName] = useState("");
  const [editFullName, setEditFullName] = useState("");
  const [editWorkPieceName, setEditWorkPieceName] = useState("");
  const [editCity, setEditCity] = useState("");
  const [editState, setEditState] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editUpi, setEditUpi] = useState("");
  const [editShopPhoto, setEditShopPhoto] = useState("");
  const [editWorkplacePhoto, setEditWorkplacePhoto] = useState("");
  const [editError, setEditError] = useState<string | null>(null);
  const shopPhotoRef = useRef<HTMLInputElement>(null);
  const workplacePhotoRef = useRef<HTMLInputElement>(null);

  // Delete Store Confirmation Modal state
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const effectiveStoreMeta = useMemo(() => {
    if (!seller) return null;
    const ov = storeOverrides[seller.id];
    const seededLoc = SEEDED_SHOP_STORES.find((st) => st.id === seller.id)
      ?.localizedShop?.[language];
    const rawLocation =
      ov?.location ||
      seller.location ||
      [ov?.city || seller.city, ov?.state || seller.state]
        .filter(Boolean)
        .join(", ");
    return {
      ...seller,
      storeName: ov?.storeName || seller.storeName,
      fullName: ov?.fullName || seller.fullName,
      workPieceName: ov?.workPieceName || seller.workPieceName,
      location: rawLocation,
      displayStoreName: ov?.storeName || seededLoc?.shopName || seller.storeName,
      displayFullName: ov?.fullName || seededLoc?.artisanName || seller.fullName,
      displayWorkPieceName:
        ov?.workPieceName || seededLoc?.materialSpecialty || seller.workPieceName,
      displayLocation: ov?.location || seededLoc?.villageState || rawLocation,
      city: ov?.city || seller.city || "",
      state: ov?.state || seller.state || "",
      phone: ov?.phone || seller.phone,
      upiId: ov?.upiId !== undefined ? ov.upiId : seller.upiId,
      shopPhoto: ov?.shopPhoto || seller.shopPhoto || "/samples/terracotta-diya.jpg",
      workplacePhoto: ov?.workplacePhoto || seller.workplacePhoto || "",
      paused: Boolean(ov?.paused),
    };
  }, [seller, storeOverrides, language]);

  // Assemble all artworks for this seller (published Studio artworks + seeded store artworks + starter workpiece)
  const sellerItems = useMemo(() => {
    if (!seller) return [];
    const byId = new Map<string, ShopListing>();

    // 1. Newly published items from Artisan Studio
    for (const pub of publishedShops) {
      if (pub.sellerId === seller.id && !itemOverrides[pub.id]?.removed) {
        byId.set(pub.id, pub);
      }
    }

    // 2. Seeded store artworks (if seeded seller)
    const seededStore = SEEDED_SHOP_STORES.find((st) => st.id === seller.id);
    if (seededStore) {
      for (const art of seededStore.artworks) {
        if (!byId.has(art.id) && !itemOverrides[art.id]?.removed) {
          byId.set(art.id, art);
        }
      }
    } else if (!itemOverrides[seller.id]?.removed) {
      // Newly registered dynamic seller's starter item (if not removed)
      if (!byId.has(seller.id)) {
        byId.set(seller.id, sellerProfileToShopListing(seller));
      }
    }

    // Apply live custom price & stock status overrides
    return Array.from(byId.values()).map((item) => {
      const ov = itemOverrides[item.id];
      return {
        ...item,
        customAskingPrice:
          typeof ov?.customPrice === "number"
            ? ov.customPrice
            : item.customAskingPrice,
        outOfStock:
          typeof ov?.outOfStock === "boolean"
            ? ov.outOfStock
            : Boolean(item.outOfStock),
      };
    });
  }, [seller, publishedShops, itemOverrides]);

  const sellerItemIds = useMemo(
    () => sellerItems.map((it) => it.id),
    [sellerItems]
  );

  const sellerOrders = useSellerOrders(seller, sellerItemIds);

  const pendingOrders = useMemo(
    () => sellerOrders.filter((o) => (o.trackingStep ?? 0) < 3),
    [sellerOrders]
  );
  const completedOrders = useMemo(
    () => sellerOrders.filter((o) => (o.trackingStep ?? 0) >= 3),
    [sellerOrders]
  );

  const visibleOrders = useMemo(() => {
    if (ordersTab === "pending") return pendingOrders;
    if (ordersTab === "completed") return completedOrders;
    return sellerOrders;
  }, [ordersTab, pendingOrders, completedOrders, sellerOrders]);

  const kpi = useMemo(() => {
    if (!effectiveStoreMeta) return null;
    return computeSellerAnalytics(
      effectiveStoreMeta,
      timeframe,
      sellerOrders,
      sellerItems
    );
  }, [effectiveStoreMeta, timeframe, sellerOrders, sellerItems]);

  // SVG Chart Geometry
  const chartGeometry = useMemo(() => {
    if (!kpi) {
      return { coords: [], linePath: "", areaPath: "", maxY: 1000 };
    }
    const maxRaw = Math.max(...kpi.series.map((p) => p.revenue), 500);
    const maxY = Math.ceil(maxRaw / 500) * 500;
    const width = 680;
    const leftPad = 36;
    const topPad = 24;
    const bottomY = 195;
    const usableH = bottomY - topPad;
    const stepX =
      kpi.series.length > 1 ? width / (kpi.series.length - 1) : width / 2;

    const coords = kpi.series.map((pt, idx) => {
      const x =
        kpi.series.length > 1 ? leftPad + idx * stepX : leftPad + width / 2;
      const y = bottomY - (pt.revenue / maxY) * usableH;
      return { x, y, pt };
    });

    const { linePath, areaPath } = buildSmoothSvgPath(coords);
    return { coords, linePath, areaPath, maxY };
  }, [kpi]);

  const activeChartPoint: {
    x: number;
    y: number;
    pt: SalesChartPoint;
  } | null =
    chartGeometry.coords.length > 0
      ? chartGeometry.coords[
          hoveredIdx !== null && hoveredIdx < chartGeometry.coords.length
            ? hoveredIdx
            : chartGeometry.coords.length - 1
        ]
      : null;

  const openEditShopModal = () => {
    if (!effectiveStoreMeta) return;
    setEditStoreName(effectiveStoreMeta.storeName);
    setEditFullName(effectiveStoreMeta.fullName);
    setEditWorkPieceName(effectiveStoreMeta.workPieceName);
    const rawLoc = effectiveStoreMeta.location || "";
    const locParts = rawLoc.split(",").map((s) => s.trim());
    const matchedState =
      effectiveStoreMeta.state ||
      INDIAN_STATES_AND_UTS.find(
        (st) => st.toLowerCase() === (locParts[locParts.length - 1] || "").toLowerCase()
      ) ||
      "";
    const parsedCity =
      effectiveStoreMeta.city ||
      (matchedState && locParts.length >= 2
        ? locParts.slice(0, -1).join(", ")
        : matchedState
        ? ""
        : rawLoc);
    setEditCity(parsedCity);
    setEditState(matchedState);
    setEditPhone(effectiveStoreMeta.phone);
    setEditUpi(effectiveStoreMeta.upiId);
    setEditShopPhoto(effectiveStoreMeta.shopPhoto);
    setEditWorkplacePhoto(effectiveStoreMeta.workplacePhoto || "");
    setEditError(null);
    setEditShopOpen(true);
  };

  const handleModalPhotoUpload = async (
    file: File | undefined,
    target: "shop" | "workplace"
  ) => {
    if (!file || !file.type.startsWith("image/")) return;
    try {
      const { dataUrl } = await compressImageToDataUrl(file, 900, 0.82);
      if (target === "shop") setEditShopPhoto(dataUrl);
      else setEditWorkplacePhoto(dataUrl);
    } catch {
      // Ignore upload compression errors
    }
  };

  const handleSaveShopDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!seller) return;
    const cleanPhone = normalizeIndianPhone(editPhone);
    if (
      !editStoreName.trim() ||
      !editFullName.trim() ||
      !editWorkPieceName.trim() ||
      cleanPhone.length < 10
    ) {
      setEditError(t.sellerLogin.validationRequired);
      return;
    }

    if (!editCity.trim() || !editState.trim()) {
      setEditError(t.sellerLogin.validationLocation);
      return;
    }

    updateSellerStoreDetails(seller, {
      storeName: editStoreName.trim(),
      fullName: editFullName.trim(),
      workPieceName: editWorkPieceName.trim(),
      city: editCity.trim(),
      state: editState.trim(),
      location: `${editCity.trim()}, ${editState.trim()}`,
      phone: cleanPhone,
      upiId: editUpi.trim(),
      shopPhoto: editShopPhoto || seller.shopPhoto,
      workplacePhoto: editWorkplacePhoto || seller.workplacePhoto,
    });

    setEditShopOpen(false);
    pushFlashToast(t.yourStore.editSuccessToast);
  };

  const handleSaveItemPrice = (itemId: string) => {
    const numeric = Math.round(Number(priceDraft));
    if (!Number.isFinite(numeric) || numeric < 50) return;
    updateStoreItemOverride(itemId, { customPrice: numeric });
    setEditingPriceId(null);
    setPriceDraft("");
  };

  return (
    <div className="relative min-h-screen text-[#faf7f2]">
      <Handicrafts3DScene compact />
      <Navbar activeTab="studio" />

      <main className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 lg:pt-10 space-y-8">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-[#1c1a18]/80 px-4 text-xs font-semibold text-[#faf7f2] hover:border-[#e2c48d]/50"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#f08046]" />
          {t.storefront.backToBuyers}
        </Link>

        {/* Strict Seller Guard when guest or logged in as a Buyer */}
        {!effectiveStoreMeta || !kpi ? (
          <section
            data-testid="seller-only-guard"
            className="mx-auto max-w-xl rounded-3xl border border-[#e2c48d]/30 bg-[#1c1a18]/90 p-8 sm:p-10 text-center backdrop-blur-xl shadow-2xl space-y-5"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#f08046]/45 bg-[#f08046]/15 text-[#f08046]">
              <Lock className="h-6 w-6" />
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#faf7f2]">
                {t.yourStore.guardTitle}
              </h1>
              <p className="text-sm text-[#faf7f2]/75">
                {t.yourStore.guardDesc}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
              <Link
                href="/login?tab=signin&redirect=%2Fseller%2Fstore"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-6 text-sm font-bold text-[#141312] shadow-lg hover:brightness-105"
              >
                <Store className="h-4 w-4" />
                {t.yourStore.guardLoginBtn}
              </Link>
              <Link
                href="/login?tab=register-seller&redirect=%2Fseller%2Fstore"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#e2c48d]/35 bg-[#141312] px-5 text-xs font-semibold text-[#e2c48d] hover:bg-[#e2c48d]/15"
              >
                {t.yourStore.guardRegisterBtn}
              </Link>
            </div>
          </section>
        ) : (
          <>
            {/* Top Store Identity Header & Actions */}
            <section
              data-testid="seller-store-header"
              className="rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 sm:p-7 backdrop-blur-xl shadow-2xl"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#e2c48d]/40 bg-[#141312] shadow-lg">
                    <CraftImage
                      src={effectiveStoreMeta.shopPhoto}
                      alt={effectiveStoreMeta.storeName}
                      fill
                      sizes="96px"
                      lowData={lowDataMode}
                      fallbackLabel={effectiveStoreMeta.storeName}
                      className="object-cover"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c48d]/35 bg-[#141312] px-3 py-0.5 text-[11px] font-bold text-[#e2c48d]">
                        <BadgeCheck className="h-3.5 w-3.5 text-[#f08046]" />
                        {t.yourStore.verifiedSellerBadge} ·{" "}
                        {effectiveStoreMeta.aadhaarMasked}
                      </span>
                      <span
                        data-testid="payout-settlement-badge"
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                        {t.yourStore.payoutSettlementBadge}
                      </span>
                      <span className="rounded-full bg-[#f08046]/15 border border-[#f08046]/35 px-2.5 py-0.5 text-[11px] font-semibold text-[#f08046]">
                        {t.yourStore.eyebrow}
                      </span>
                      {effectiveStoreMeta.paused && (
                        <span
                          data-testid="seller-paused-badge"
                          className="inline-flex items-center gap-1 rounded-full border border-amber-400/45 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-200"
                        >
                          <PauseCircle className="h-3 w-3" />
                          {t.yourStore.pausedBadge}
                        </span>
                      )}
                      {lowDataMode && (
                        <span
                          data-testid="seller-low-data-pill"
                          className="inline-flex items-center gap-1 rounded-full border border-[#f08046]/45 bg-[#f08046]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#f08046]"
                        >
                          <Cpu className="h-3 w-3" />
                          {t.shops.lowDataActivePill}
                        </span>
                      )}
                    </div>

                    <h1
                      data-testid="seller-dashboard-store-name"
                      className="font-display text-3xl sm:text-4xl font-semibold text-[#faf7f2]"
                    >
                      {effectiveStoreMeta.displayStoreName}
                    </h1>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#faf7f2]/75">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#e2c48d]">
                        <User className="h-3.5 w-3.5 text-[#f08046]" />
                        {effectiveStoreMeta.displayFullName}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                        {effectiveStoreMeta.displayLocation}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-[#f08046]" />
                        {effectiveStoreMeta.displayWorkPieceName}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Top Right Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    data-testid="edit-shop-details-btn"
                    onClick={openEditShopModal}
                    className="min-h-[48px] rounded-2xl border border-[#e2c48d]/40 bg-[#141312]/90 px-4 text-xs sm:text-sm font-semibold text-[#e2c48d] hover:bg-[#e2c48d]/15 flex items-center gap-2 cursor-pointer"
                  >
                    <Edit3 className="h-4 w-4 text-[#f08046]" />
                    {t.yourStore.editShopBtn}
                  </button>

                  <Link
                    href="/?tab=studio"
                    data-testid="go-to-studio-btn"
                    className="min-h-[48px] rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-5 text-xs sm:text-sm font-bold text-[#141312] shadow-[0_10px_30px_rgba(240,128,70,0.3)] hover:brightness-105 flex items-center gap-2"
                  >
                    <Wand2 className="h-4 w-4" />
                    {t.yourStore.goToStudioBtn}
                  </Link>
                </div>
              </div>
            </section>

            {/* Paused Store Notice Banner */}
            {effectiveStoreMeta.paused && seller && (
              <section
                data-testid="store-paused-banner"
                className="rounded-2xl border border-amber-400/45 bg-amber-500/15 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 backdrop-blur-md"
              >
                <div className="flex items-start gap-3">
                  <PauseCircle className="h-5 w-5 shrink-0 text-amber-300 mt-0.5" />
                  <div className="space-y-0.5">
                    <h2 className="text-sm font-bold text-amber-100">
                      {t.yourStore.pausedBannerTitle}
                    </h2>
                    <p className="text-xs text-amber-100/80">
                      {t.yourStore.pausedBannerDesc}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    updateSellerStoreDetails(seller, { paused: false });
                    pushFlashToast(t.yourStore.storeResumedToast);
                  }}
                  className="min-h-[40px] shrink-0 rounded-xl bg-amber-300 px-4 text-xs font-bold text-[#141312] hover:brightness-105 flex items-center gap-1.5 cursor-pointer"
                >
                  <PlayCircle className="h-4 w-4" />
                  {t.yourStore.resumeStoreBtn}
                </button>
              </section>
            )}

            {/* Seller Performance & Analytics Section (YouTube Studio / Amazon Seller Style) */}
            <section
              data-testid="seller-analytics-section"
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-[#f08046]" />
                  <h2 className="font-display text-2xl font-semibold text-[#faf7f2]">
                    {t.yourStore.analyticsHeading}
                  </h2>
                </div>

                {/* Week / Month / Year Timeframe Pills */}
                <div
                  role="tablist"
                  aria-label={t.yourStore.analyticsHeading}
                  className="inline-flex rounded-2xl border border-[#e2c48d]/25 bg-[#1c1a18]/90 p-1"
                >
                  {(
                    [
                      { key: "7d", label: t.yourStore.timeframeWeek },
                      { key: "30d", label: t.yourStore.timeframeMonth },
                      { key: "12m", label: t.yourStore.timeframeYear },
                    ] as const
                  ).map((item) => {
                    const active = timeframe === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        data-testid={`chart-timeframe-${item.key}`}
                        onClick={() => {
                          setTimeframe(item.key);
                          setHoveredIdx(null);
                        }}
                        className={`min-h-[38px] rounded-xl px-3.5 text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312] shadow-md"
                            : "text-[#faf7f2]/70 hover:text-[#faf7f2]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4 KPI Summary Cards */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div
                  data-testid="kpi-total-revenue"
                  className="rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 backdrop-blur-md shadow-xl flex flex-col justify-between min-h-[164px] gap-2.5"
                >
                  <div className="flex items-center justify-between text-xs text-[#e2c48d]">
                    <span className="font-semibold">
                      {t.yourStore.kpiRevenueTitle}
                    </span>
                    <IndianRupee className="h-4 w-4 text-[#f08046]" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-3xl font-bold text-[#faf7f2] tabular-nums">
                      {formatInr(kpi.totalRevenue)}
                    </p>
                    <p
                      data-testid="kpi-artisan-payout"
                      className="text-[11px] font-semibold text-emerald-300 leading-snug"
                    >
                      {formatInr(kpi.artisanPayoutTotal)} ·{" "}
                      {t.yourStore.artisanPayoutSub}
                    </p>
                    <p
                      data-testid="kpi-payout-breakdown"
                      title={t.yourStore.payoutFeeBreakdown}
                      className="text-[10px] text-[#faf7f2]/55 leading-snug"
                    >
                      {t.yourStore.payoutFeeBreakdown}
                    </p>
                  </div>
                  <TrendBadge
                    pct={kpi.revenueTrendPct}
                    subLabel={t.yourStore.vsPrevPeriod}
                  />
                </div>

                <div
                  data-testid="kpi-total-orders"
                  className="rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 backdrop-blur-md shadow-xl flex flex-col justify-between min-h-[164px] gap-2.5"
                >
                  <div className="flex items-center justify-between text-xs text-[#e2c48d]">
                    <span className="font-semibold">
                      {t.yourStore.kpiOrdersTitle}
                    </span>
                    <Package className="h-4 w-4 text-[#f08046]" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-3xl font-bold text-[#faf7f2] tabular-nums">
                      {kpi.totalOrdersCount}
                    </p>
                    <p className="text-[11px] font-medium text-[#faf7f2]/70">
                      {kpi.pendingOrdersCount} {t.yourStore.pendingLabel} ·{" "}
                      {kpi.completedOrdersCount} {t.yourStore.completedLabel}
                    </p>
                  </div>
                  <TrendBadge
                    pct={kpi.ordersTrendPct}
                    subLabel={t.yourStore.vsPrevPeriod}
                  />
                </div>

                <div
                  data-testid="kpi-store-views"
                  className="rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 backdrop-blur-md shadow-xl flex flex-col justify-between min-h-[164px] gap-2.5"
                >
                  <div className="flex items-center justify-between text-xs text-[#e2c48d]">
                    <span className="font-semibold">
                      {t.yourStore.kpiViewsTitle}
                    </span>
                    <Eye className="h-4 w-4 text-[#f08046]" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-3xl font-bold text-[#faf7f2] tabular-nums">
                      {kpi.storeViews.toLocaleString("en-IN")}
                    </p>
                    <p className="text-[11px] font-semibold text-[#e2c48d]">
                      {kpi.conversionRatePct}% {t.yourStore.conversionLabel}
                    </p>
                  </div>
                  <TrendBadge
                    pct={kpi.viewsTrendPct}
                    subLabel={t.yourStore.vsPrevPeriod}
                  />
                </div>

                <div
                  data-testid="kpi-seller-health"
                  className="rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 backdrop-blur-md shadow-xl flex flex-col justify-between min-h-[164px] gap-2.5"
                >
                  <div className="flex items-center justify-between text-xs text-[#e2c48d]">
                    <span className="font-semibold">
                      {t.yourStore.kpiHealthTitle}
                    </span>
                    <HeartHandshake className="h-4 w-4 text-[#f08046]" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-3xl font-bold text-[#faf7f2] tabular-nums whitespace-nowrap flex items-center gap-1.5">
                      <span>{kpi.sellerRating.toFixed(1)}</span>
                      <span className="text-[#e2c48d]">★</span>
                    </p>
                    <p className="text-[11px] font-semibold text-emerald-300">
                      {kpi.onTimeFulfillmentPct}% {t.yourStore.fulfillmentLabel}
                    </p>
                  </div>
                  <TrendBadge
                    pct={kpi.healthTrendPct}
                    subLabel={t.yourStore.ratingLabel}
                  />
                </div>
              </div>

              {/* Interactive SVG Area Chart Card */}
              <div className="rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 sm:p-6 backdrop-blur-xl shadow-2xl space-y-4">
                {activeChartPoint && (
                  <div
                    data-testid="sales-chart-tooltip"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e2c48d]/25 bg-[#141312]/85 px-4 py-2.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#f08046]" />
                      <span className="font-bold text-[#e2c48d]">
                        {localizeChartLabel(activeChartPoint.pt.label, language)}
                      </span>
                      <span className="text-[#faf7f2]/80">
                        · {activeChartPoint.pt.ordersCount}{" "}
                        {t.yourStore.ordersTooltipSuffix}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold border ${
                          activeChartPoint.pt.deltaVsPrevPct === null
                            ? "border-white/15 bg-white/5 text-[#faf7f2]/65"
                            : activeChartPoint.pt.deltaVsPrevPct >= 0
                            ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                            : "border-red-400/35 bg-red-500/15 text-red-300"
                        }`}
                      >
                        {activeChartPoint.pt.deltaVsPrevPct === null
                          ? t.yourStore.tooltipNoPrev
                          : `${
                              activeChartPoint.pt.deltaVsPrevPct >= 0 ? "▲ +" : "▼ "
                            }${activeChartPoint.pt.deltaVsPrevPct}% ${
                              t.yourStore.tooltipVsPrev
                            }`}
                      </span>
                    </div>
                    <div className="font-mono text-sm font-bold text-[#faf7f2]">
                      {t.yourStore.revenueTooltipLabel}:{" "}
                      <span className="text-[#f08046]">
                        {formatInr(activeChartPoint.pt.revenue)}
                      </span>
                    </div>
                  </div>
                )}

                <div className="relative w-full overflow-hidden">
                  {hoveredIdx !== null && activeChartPoint && (
                    <div
                      data-testid="sales-chart-floating-tooltip"
                      style={{
                        left: `${Math.min(
                          82,
                          Math.max(18, (activeChartPoint.x / 750) * 100)
                        )}%`,
                      }}
                      className="pointer-events-none absolute top-1 z-20 -translate-x-1/2 rounded-xl border border-[#e2c48d]/45 bg-[#141312]/95 px-3 py-2 text-[11px] shadow-2xl backdrop-blur-md"
                    >
                      <div className="font-bold text-[#e2c48d]">
                        {localizeChartLabel(activeChartPoint.pt.label, language)} ·{" "}
                        {formatInr(activeChartPoint.pt.revenue)}
                      </div>
                      <div className="text-[#faf7f2]/75">
                        {activeChartPoint.pt.ordersCount}{" "}
                        {t.yourStore.ordersTooltipSuffix} ·{" "}
                        {activeChartPoint.pt.deltaVsPrevPct === null
                          ? t.yourStore.tooltipNoPrev
                          : `${
                              activeChartPoint.pt.deltaVsPrevPct >= 0 ? "+" : ""
                            }${activeChartPoint.pt.deltaVsPrevPct}% ${
                              t.yourStore.tooltipVsPrev
                            }`}
                      </div>
                    </div>
                  )}
                  <svg
                    viewBox="0 0 750 230"
                    role="img"
                    aria-label={t.yourStore.analyticsHeading}
                    className="h-56 w-full select-none overflow-visible"
                    onMouseLeave={() => setHoveredIdx(null)}
                  >
                    <defs>
                      <linearGradient
                        id="kalaSalesAreaGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#f08046" stopOpacity="0.45" />
                        <stop
                          offset="65%"
                          stopColor="#e2c48d"
                          stopOpacity="0.12"
                        />
                        <stop offset="100%" stopColor="#141312" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Horizontal Gridlines & Y Labels */}
                    {[0.25, 0.5, 0.75, 1].map((ratio) => {
                      const y = 195 - ratio * (195 - 24);
                      const tickVal = Math.round(chartGeometry.maxY * ratio);
                      return (
                        <g key={ratio}>
                          <line
                            x1={36}
                            y1={y}
                            x2={722}
                            y2={y}
                            stroke="rgba(255,255,255,0.08)"
                            strokeDasharray="4 4"
                          />
                          <text
                            x={4}
                            y={y + 4}
                            fill="rgba(250,247,242,0.45)"
                            fontSize="10"
                          >
                            ₹{tickVal >= 1000 ? `${(tickVal / 1000).toFixed(0)}k` : tickVal}
                          </text>
                        </g>
                      );
                    })}

                    {/* Gradient Fill & Terracotta Trend Stroke */}
                    {chartGeometry.areaPath && (
                      <path
                        d={chartGeometry.areaPath}
                        fill="url(#kalaSalesAreaGrad)"
                      />
                    )}
                    {chartGeometry.linePath && (
                      <path
                        d={chartGeometry.linePath}
                        fill="none"
                        stroke="#f08046"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    )}

                    {/* Vertical Hover Guide */}
                    {activeChartPoint && (
                      <line
                        x1={activeChartPoint.x}
                        y1={20}
                        x2={activeChartPoint.x}
                        y2={195}
                        stroke="#e2c48d"
                        strokeOpacity="0.4"
                        strokeDasharray="3 3"
                      />
                    )}

                    {/* Data Points & X Axis Labels */}
                    {chartGeometry.coords.map((item, idx) => {
                      const isActive =
                        activeChartPoint?.pt.key === item.pt.key;
                      return (
                        <g
                          key={item.pt.key}
                          tabIndex={0}
                          role="button"
                          aria-label={`${localizeChartLabel(item.pt.label, language)}: ${formatInr(
                            item.pt.revenue
                          )} (${item.pt.ordersCount} ${
                            t.yourStore.ordersTooltipSuffix
                          })`}
                          className="cursor-pointer focus:outline-none"
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onFocus={() => setHoveredIdx(idx)}
                          onBlur={() => setHoveredIdx(null)}
                          onClick={() => setHoveredIdx(idx)}
                        >
                          {/* Invisible larger hit target */}
                          <rect
                            x={item.x - 18}
                            y={18}
                            width={36}
                            height={185}
                            fill="transparent"
                          />
                          <circle
                            cx={item.x}
                            cy={item.y}
                            r={isActive ? 6 : 4}
                            fill={isActive ? "#e2c48d" : "#f08046"}
                            stroke="#141312"
                            strokeWidth="2"
                          />
                          <text
                            x={item.x}
                            y={216}
                            textAnchor="middle"
                            fill={
                              isActive
                                ? "#e2c48d"
                                : "rgba(250,247,242,0.6)"
                            }
                            fontSize="11"
                            fontWeight={isActive ? "700" : "500"}
                          >
                            {localizeChartLabel(item.pt.label, language)}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Quick Actionable Seller Insights Callout */}
                {(() => {
                  const outOfStockCount = sellerItems.filter(
                    (it) => it.outOfStock
                  ).length;
                  const topMatchedItem =
                    sellerItems.find(
                      (it) => it.productTitle === kpi.topItemTitle
                    ) ?? sellerItems[0];
                  const localizedTopTitle = topMatchedItem
                    ? getLocalizedTitle(topMatchedItem, language)
                    : kpi.topItemTitle;
                  const optimizeTarget =
                    sellerItems.find((it) => {
                      const p = it.customAskingPrice ?? it.pricing.recommendedFloor;
                      return p < it.pricing.recommendedFloor;
                    }) ?? topMatchedItem;
                  const targetOptimalPrice = optimizeTarget
                    ? Math.max(
                        optimizeTarget.pricing.recommendedFloor,
                        Math.round(
                          (optimizeTarget.pricing.recommendedFloor * 1.08) / 10
                        ) * 10
                      )
                    : 0;

                  const handleToggleInsightVoice = () => {
                    if (
                      typeof window === "undefined" ||
                      !("speechSynthesis" in window)
                    ) {
                      pushFlashToast(t.yourStore.voiceUnsupportedToast);
                      return;
                    }
                    if (isSpeakingInsight) {
                      stopInsightSpeech();
                      return;
                    }
                    stopInsightSpeech();
                    const summaryParts = [
                      `${t.yourStore.insightsPrefix}`,
                      kpi.pendingOrdersCount > 0
                        ? `${kpi.pendingOrdersCount} ${t.yourStore.insightsAwaitingSuffix}.`
                        : "",
                      `${t.yourStore.insightsUpPrefix} ${kpi.revenueTrendPct}%.`,
                      `${localizedTopTitle} ${t.yourStore.insightsTopItemSuffix}.`,
                      outOfStockCount > 0
                        ? t.yourStore.actionRestockHint
                        : t.yourStore.actionBundleHint,
                    ].filter(Boolean);
                    const utterance = new SpeechSynthesisUtterance(
                      summaryParts.join(" ")
                    );
                    utterance.lang = langMeta.speechLang;
                    utterance.rate = 0.96;
                    utterance.onstart = () => setIsSpeakingInsight(true);
                    utterance.onend = () => setIsSpeakingInsight(false);
                    utterance.onerror = () => setIsSpeakingInsight(false);
                    setIsSpeakingInsight(true);
                    window.speechSynthesis.speak(utterance);
                  };

                  return (
                    <div
                      data-testid="seller-insights-banner"
                      className="rounded-2xl border border-[#f08046]/35 bg-gradient-to-r from-[#f08046]/15 via-[#141312]/90 to-[#e2c48d]/10 px-4 py-3.5 text-xs sm:text-sm text-[#faf7f2] flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                    >
                      <div className="flex items-start sm:items-center gap-2.5 flex-1">
                        <Sparkles className="h-4 w-4 shrink-0 text-[#f08046] mt-0.5 sm:mt-0" />
                        <div className="space-y-0.5">
                          <p>
                            <span className="font-bold text-[#e2c48d]">
                              {t.yourStore.insightsPrefix}
                            </span>{" "}
                            {kpi.pendingOrdersCount > 0 ? (
                              <>
                                <strong className="text-[#f08046]">
                                  {kpi.pendingOrdersCount}
                                </strong>{" "}
                                {t.yourStore.insightsAwaitingSuffix} ·{" "}
                              </>
                            ) : null}
                            {t.yourStore.insightsUpPrefix}{" "}
                            <strong className="text-emerald-300">
                              +{kpi.revenueTrendPct}%
                            </strong>{" "}
                            —{" "}
                            <strong className="text-[#e2c48d]">
                              {localizedTopTitle}
                            </strong>{" "}
                            {t.yourStore.insightsTopItemSuffix}.
                          </p>
                          <p className="text-[11px] text-[#faf7f2]/75">
                            {outOfStockCount > 0
                              ? t.yourStore.actionRestockHint
                              : t.yourStore.actionBundleHint}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          data-testid="seller-insight-listen-btn"
                          aria-pressed={isSpeakingInsight}
                          onClick={handleToggleInsightVoice}
                          className={`min-h-[38px] rounded-xl border px-3.5 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                            isSpeakingInsight
                              ? "border-[#f08046] bg-[#f08046]/25 text-[#f08046]"
                              : "border-[#e2c48d]/40 bg-[#141312]/90 text-[#e2c48d] hover:border-[#f08046]"
                          }`}
                        >
                          {isSpeakingInsight ? (
                            <>
                              <VolumeX className="h-3.5 w-3.5" />
                              <span>{t.yourStore.voiceStopBtn}</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-3.5 w-3.5 text-[#f08046]" />
                              <span>{t.yourStore.voiceListenBtn}</span>
                            </>
                          )}
                        </button>

                        {optimizeTarget && (
                          <button
                            type="button"
                            data-testid="seller-insight-optimize-btn"
                            onClick={() => {
                              updateStoreItemOverride(optimizeTarget.id, {
                                customPrice: targetOptimalPrice,
                              });
                              pushFlashToast(
                                `${t.yourStore.priceUpdatedToastPrefix} ${formatInr(
                                  targetOptimalPrice
                                )} ${t.yourStore.priceUpdatedToastSuffix}`
                              );
                            }}
                            className="min-h-[38px] shrink-0 rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-4 text-xs font-bold text-[#141312] shadow-md hover:brightness-105 flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>
                              {t.yourStore.actionOptimizePrice} (
                              {formatInr(targetOptimalPrice)})
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </section>

            {/* Store Items for Sale Section */}
            <section data-testid="seller-store-items" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-[#f08046]" />
                  <h2 className="font-display text-2xl font-semibold text-[#faf7f2]">
                    {t.yourStore.itemsHeading}
                  </h2>
                  <span className="rounded-full border border-[#e2c48d]/30 bg-[#141312] px-2.5 py-0.5 text-xs font-bold text-[#e2c48d]">
                    {sellerItems.length}
                  </span>
                </div>
              </div>

              {sellerItems.length === 0 ? (
                <div
                  data-testid="seller-items-empty"
                  className="rounded-3xl border border-dashed border-[#e2c48d]/35 bg-[#1c1a18]/80 p-10 text-center backdrop-blur-md space-y-4"
                >
                  <PlusCircle className="mx-auto h-9 w-9 text-[#f08046]" />
                  <h3 className="font-display text-2xl font-semibold text-[#faf7f2]">
                    {t.yourStore.emptyItemsTitle}
                  </h3>
                  <p className="text-sm text-[#faf7f2]/70 max-w-md mx-auto">
                    {t.yourStore.emptyItemsDesc}
                  </p>
                  <Link
                    href="/?tab=studio"
                    data-testid="publish-first-artwork-btn"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-6 text-sm font-bold text-[#141312] shadow-lg"
                  >
                    <Wand2 className="h-4 w-4" />
                    {t.yourStore.publishFirstBtn}
                  </Link>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {sellerItems.map((item) => {
                    const displayTitle = getLocalizedTitle(item, language);
                    const photoSrc =
                      item.photos?.warmStudioDataUrl ||
                      item.photos?.whiteCatalogDataUrl ||
                      item.photos?.rawDataUrl ||
                      "/samples/terracotta-diya.jpg";
                    const itemPrice =
                      item.customAskingPrice ?? item.pricing.recommendedFloor;
                    const fairFloor = item.pricing.recommendedFloor;
                    const middlemanRate = Math.max(
                      100,
                      item.pricing.localFairPrice || Math.round(fairFloor * 0.5)
                    );
                    const vsMiddlemanPct = Math.max(
                      15,
                      Math.round(
                        ((itemPrice - middlemanRate) / middlemanRate) * 100
                      )
                    );
                    const isBelowFair = itemPrice < fairFloor;
                    const isOut = Boolean(item.outOfStock);
                    const isEditingPrice = editingPriceId === item.id;

                    return (
                      <article
                        key={item.id}
                        data-testid={`seller-item-card-${item.id}`}
                        className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 backdrop-blur-md shadow-xl"
                      >
                        <div className="relative h-48 w-full overflow-hidden bg-[#141312]">
                          <CraftImage
                            src={photoSrc}
                            alt={displayTitle}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            lowData={lowDataMode}
                            fallbackLabel={displayTitle}
                            className={`object-cover ${
                              isOut ? "opacity-55 grayscale-[30%]" : ""
                            }`}
                          />
                          <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/55 to-transparent" />
                          <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1.5">
                            <span className="max-w-[54%] truncate rounded-full bg-[#141312]/90 border border-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#e2c48d] backdrop-blur-sm">
                              {t.shops.categories[item.shopCategory]}
                            </span>
                            <span
                              data-testid={`seller-item-status-${item.id}`}
                              className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-bold border backdrop-blur-sm ${
                                isOut
                                  ? "bg-red-500/25 border-red-400/50 text-red-100"
                                  : "bg-emerald-500/25 border-emerald-400/50 text-emerald-100"
                              }`}
                            >
                              {isOut
                                ? t.yourStore.statusOutOfStock
                                : t.yourStore.statusActive}
                            </span>
                          </div>
                        </div>

                        <div className="flex-1 p-4 space-y-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              data-testid={`ai-price-health-${item.id}`}
                              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                                isBelowFair
                                  ? "border-amber-400/45 bg-amber-500/15 text-amber-200"
                                  : "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                              }`}
                            >
                              <ShieldCheck className="h-3 w-3 shrink-0" />
                              {isBelowFair
                                ? `${t.yourStore.priceHealthBoost} (+₹${
                                    fairFloor - itemPrice
                                  })`
                                : `${t.yourStore.priceHealthFair} · +${vsMiddlemanPct}% ${t.yourStore.priceHealthMarginSuffix}`}
                            </span>
                          </div>

                          <h3 className="font-display text-lg font-semibold leading-snug text-[#faf7f2] line-clamp-2">
                            {displayTitle}
                          </h3>

                          {isEditingPrice ? (
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                min={50}
                                step={10}
                                data-testid={`price-input-${item.id}`}
                                value={priceDraft}
                                onChange={(e) => setPriceDraft(e.target.value)}
                                className="min-h-[38px] w-full rounded-xl border border-[#f08046] bg-[#141312] px-3 text-sm font-bold text-[#faf7f2] focus:outline-none"
                              />
                              <button
                                type="button"
                                data-testid={`save-price-${item.id}`}
                                onClick={() => handleSaveItemPrice(item.id)}
                                className="min-h-[38px] rounded-xl bg-[#f08046] px-3 text-xs font-bold text-[#141312] cursor-pointer"
                              >
                                {t.yourStore.savePrice}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingPriceId(null);
                                  setPriceDraft("");
                                }}
                                className="min-h-[38px] rounded-xl border border-white/15 px-2.5 text-xs text-[#faf7f2]/70 cursor-pointer"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between gap-2">
                              <span
                                data-testid={`seller-item-price-${item.id}`}
                                className="font-display text-2xl font-bold text-[#e2c48d]"
                              >
                                {formatInr(itemPrice)}
                              </span>
                              <button
                                type="button"
                                data-testid={`fair-price-check-btn-${item.id}`}
                                onClick={() => setOpenPriceCheckId(item.id)}
                                className="inline-flex items-center gap-1 rounded-xl border border-[#e2c48d]/30 bg-[#141312]/90 px-2.5 py-1.5 text-[11px] font-semibold text-[#e2c48d] hover:border-[#f08046] cursor-pointer"
                              >
                                <Coins className="h-3 w-3 text-[#f08046]" />
                                <span>{t.yourStore.fairPriceCheckBtn}</span>
                              </button>
                            </div>
                          )}

                          <div className="flex flex-wrap gap-2 border-t border-white/10 pt-3">
                            <button
                              type="button"
                              data-testid={`toggle-stock-${item.id}`}
                              onClick={() =>
                                updateStoreItemOverride(item.id, {
                                  outOfStock: !isOut,
                                })
                              }
                              className="min-h-[36px] flex-1 rounded-xl border border-[#e2c48d]/30 bg-[#141312] px-2.5 text-[11px] font-semibold text-[#e2c48d] hover:border-[#f08046] cursor-pointer"
                            >
                              {isOut
                                ? t.yourStore.toggleInStock
                                : t.yourStore.toggleOutOfStock}
                            </button>

                            <button
                              type="button"
                              data-testid={`edit-price-${item.id}`}
                              onClick={() => {
                                setEditingPriceId(item.id);
                                setPriceDraft(String(itemPrice));
                              }}
                              className="min-h-[36px] rounded-xl border border-white/15 bg-white/5 px-2.5 text-[11px] font-semibold text-[#faf7f2] hover:border-[#e2c48d]/45 flex items-center gap-1 cursor-pointer"
                            >
                              <Pencil className="h-3 w-3 text-[#f08046]" />
                              {t.yourStore.quickEditPrice}
                            </button>

                            <button
                              type="button"
                              data-testid={`remove-item-${item.id}`}
                              onClick={() =>
                                updateStoreItemOverride(item.id, {
                                  removed: true,
                                })
                              }
                              aria-label={`${t.yourStore.removeItem}: ${displayTitle}`}
                              className="min-h-[36px] rounded-xl border border-red-400/35 bg-red-500/10 px-2.5 text-[11px] font-semibold text-red-200 hover:bg-red-500 hover:text-white flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              {t.yourStore.removeItem}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Orders Received Section (New / Pending vs Completed vs All) */}
            <section
              data-testid="seller-orders-received"
              className="space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2">
                    <PackageCheck className="h-5 w-5 text-[#f08046]" />
                    <h2 className="font-display text-2xl font-semibold text-[#faf7f2]">
                      {t.yourStore.ordersHeading}
                    </h2>
                  </div>

                  {isDemoControlsEnabled && (
                    <button
                      type="button"
                      data-testid="simulate-demo-order-btn"
                      onClick={() => {
                        simulateDemoOrderForSeller(
                          effectiveStoreMeta,
                          sellerItems
                        );
                        setOrdersTab("pending");
                        pushFlashToast(t.yourStore.simulateOrderToast);
                      }}
                      className="min-h-[34px] rounded-xl border border-[#f08046]/45 bg-[#f08046]/15 px-3 text-[11px] font-bold text-[#e2c48d] hover:bg-[#f08046]/25 flex items-center gap-1.5 cursor-pointer"
                    >
                      <PlusCircle className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.yourStore.simulateOrderBtn}
                    </button>
                  )}
                </div>

                <div
                  role="tablist"
                  aria-label={t.yourStore.ordersHeading}
                  className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#e2c48d]/25 bg-[#1c1a18]/90 p-1.5"
                >
                  {(
                    [
                      {
                        id: "pending",
                        label: t.yourStore.tabPending,
                        count: pendingOrders.length,
                      },
                      {
                        id: "completed",
                        label: t.yourStore.tabCompleted,
                        count: completedOrders.length,
                      },
                      {
                        id: "all",
                        label: t.yourStore.tabAll,
                        count: sellerOrders.length,
                      },
                    ] as const
                  ).map((tab) => {
                    const active = ordersTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        data-testid={`orders-tab-${tab.id}`}
                        onClick={() => setOrdersTab(tab.id)}
                        className={`min-h-[38px] rounded-xl px-3.5 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                          active
                            ? "bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312] shadow-sm"
                            : "text-[#faf7f2]/75 hover:text-[#faf7f2]"
                        }`}
                      >
                        <span>{tab.label}</span>
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                            active
                              ? "bg-[#141312]/20 text-[#141312]"
                              : "bg-[#f08046]/20 text-[#f08046]"
                          }`}
                        >
                          {tab.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {visibleOrders.length === 0 ? (
                <div
                  data-testid="seller-orders-empty"
                  className="rounded-3xl border border-[#e2c48d]/20 bg-[#1c1a18]/80 p-10 text-center backdrop-blur-md space-y-2"
                >
                  <Package className="mx-auto h-8 w-8 text-[#e2c48d]/70" />
                  <h3 className="font-display text-xl font-semibold text-[#faf7f2]">
                    {t.yourStore.emptyOrdersTitle}
                  </h3>
                  <p className="text-xs text-[#faf7f2]/65 max-w-md mx-auto">
                    {t.yourStore.emptyOrdersDesc}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {visibleOrders.map((order) => {
                    const step = order.trackingStep ?? 0;
                    const isCompleted = step >= 3;
                    const statusLabel = t.yourStore.orderStatusLabels[step];
                    return (
                      <article
                        key={order.orderId}
                        data-testid={`seller-order-card-${order.orderId}`}
                        className="rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 backdrop-blur-xl shadow-xl space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-sm font-bold text-[#e2c48d]">
                              {order.orderId}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                                isCompleted
                                  ? "border-emerald-400/45 bg-emerald-500/15 text-emerald-300"
                                  : step === 2
                                  ? "border-[#e2c48d]/45 bg-[#e2c48d]/15 text-[#e2c48d]"
                                  : "border-[#f08046]/50 bg-[#f08046]/15 text-[#f08046]"
                              }`}
                            >
                              {statusLabel}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#faf7f2]/80">
                              <CreditCard className="h-3 w-3 text-[#e2c48d]" />
                              {order.paymentMethod}
                            </span>
                          </div>

                          <span className="text-xs text-[#faf7f2]/60">
                            {order.createdAt.slice(0, 10)}
                          </span>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-center gap-4 min-w-0">
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#141312]">
                              <CraftImage
                                src={
                                  order.itemImage ||
                                  "/samples/terracotta-diya.jpg"
                                }
                                alt={order.itemTitle}
                                fill
                                sizes="64px"
                                lowData={lowDataMode}
                                fallbackLabel={order.itemTitle}
                                className="object-cover"
                              />
                            </div>

                            <div className="min-w-0 space-y-1">
                              <h3 className="font-display text-lg font-semibold text-[#faf7f2] truncate">
                                {order.itemTitle}
                              </h3>
                              <p className="text-xs text-[#faf7f2]/80">
                                <strong className="text-[#e2c48d]">
                                  {t.yourStore.buyerLabel}:
                                </strong>{" "}
                                {order.customerName} · {t.yourStore.qtyLabel}:{" "}
                                {order.quantity} · {order.deliveryState}
                              </p>
                              <p className="text-[11px] text-[#faf7f2]/60 truncate">
                                {order.deliveryAddress}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 sm:justify-end shrink-0">
                            <span className="font-display text-2xl font-bold text-[#faf7f2]">
                              {formatInr(order.totalAmount)}
                            </span>

                            {!isCompleted && (
                              <div className="flex flex-wrap gap-2">
                                {step < 2 && (
                                  <button
                                    type="button"
                                    data-testid={`mark-shipped-${order.orderId}`}
                                    onClick={() =>
                                      setOrderTrackingStep(order.orderId, 2)
                                    }
                                    className="min-h-[40px] rounded-xl border border-[#e2c48d]/45 bg-[#141312] px-3.5 text-xs font-bold text-[#e2c48d] hover:bg-[#e2c48d]/15 flex items-center gap-1.5 cursor-pointer"
                                  >
                                    <Truck className="h-3.5 w-3.5 text-[#f08046]" />
                                    {t.yourStore.markShippedBtn}
                                  </button>
                                )}

                                <button
                                  type="button"
                                  data-testid={`mark-completed-${order.orderId}`}
                                  onClick={() =>
                                    setOrderTrackingStep(order.orderId, 3)
                                  }
                                  className="min-h-[40px] rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-4 text-xs font-bold text-[#141312] hover:brightness-105 flex items-center gap-1.5 cursor-pointer"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  {t.yourStore.markCompletedBtn}
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Danger Zone at Bottom of Seller Store Dashboard */}
            <section
              data-testid="seller-store-danger-zone"
              className="rounded-3xl border border-red-400/40 bg-[#231412]/80 p-6 sm:p-7 backdrop-blur-xl shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-300">
                  <AlertTriangle className="h-4 w-4 text-[#f08046]" />
                  <span>{t.dangerZone.title}</span>
                </div>
                <p className="text-sm text-[#faf7f2]/75 max-w-2xl">
                  {t.dangerZone.sellerSectionDesc}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  data-testid="pause-store-btn"
                  onClick={() => {
                    const nextPaused = !effectiveStoreMeta.paused;
                    updateSellerStoreDetails(effectiveStoreMeta, {
                      paused: nextPaused,
                    });
                    pushFlashToast(
                      nextPaused
                        ? t.yourStore.storePausedToast
                        : t.yourStore.storeResumedToast
                    );
                  }}
                  className="min-h-[46px] rounded-2xl border border-amber-400/55 bg-amber-500/10 px-4 text-xs sm:text-sm font-bold text-amber-200 hover:bg-amber-500/25 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {effectiveStoreMeta.paused ? (
                    <>
                      <PlayCircle className="h-4 w-4" />
                      {t.yourStore.resumeStoreBtn}
                    </>
                  ) : (
                    <>
                      <PauseCircle className="h-4 w-4" />
                      {t.yourStore.pauseStoreBtn}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  data-testid="remove-seller-account-btn"
                  onClick={() => {
                    setConfirmDeleteTypedName("");
                    setConfirmDeleteOpen(true);
                  }}
                  className="min-h-[46px] rounded-2xl border border-red-400/65 bg-red-500/10 px-5 text-xs sm:text-sm font-bold text-red-200 hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                  {t.yourStore.deleteStoreBtn}
                </button>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Edit Shop Details Modal */}
      {editShopOpen && seller && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div
            onClick={() => setEditShopOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            data-testid="edit-shop-modal"
            aria-label={t.yourStore.editModalTitle}
            className="relative z-10 w-full max-w-xl rounded-3xl border border-[#e2c48d]/35 bg-[#1c1a18]/95 p-6 sm:p-7 backdrop-blur-xl shadow-2xl space-y-5 my-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <h2 className="font-display text-2xl font-semibold text-[#faf7f2] flex items-center gap-2">
                <Store className="h-5 w-5 text-[#f08046]" />
                {t.yourStore.editModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setEditShopOpen(false)}
                aria-label={t.yourStore.editModalCancel}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#141312] text-[#faf7f2]/75 hover:text-[#faf7f2] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveShopDetails} className="space-y-4">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-store-name"
                    className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <Store className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.sellerLogin.storeNameLabel}
                  </label>
                  <input
                    id="edit-store-name"
                    type="text"
                    required
                    value={editStoreName}
                    onChange={(e) => setEditStoreName(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#141312]/90 px-3.5 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-artisan-name"
                    className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <User className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.sellerLogin.fullNameLabel}
                  </label>
                  <input
                    id="edit-artisan-name"
                    type="text"
                    required
                    value={editFullName}
                    onChange={(e) => setEditFullName(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#141312]/90 px-3.5 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-workpiece-name"
                  className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#f08046]" />
                  {t.sellerLogin.workPieceNameLabel}
                </label>
                <input
                  id="edit-workpiece-name"
                  type="text"
                  required
                  value={editWorkPieceName}
                  onChange={(e) => setEditWorkPieceName(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#141312]/90 px-3.5 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none"
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-city"
                    className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.sellerLogin.cityLabel}
                  </label>
                  <input
                    id="edit-city"
                    type="text"
                    required
                    value={editCity}
                    onChange={(e) => setEditCity(e.target.value)}
                    placeholder={t.sellerLogin.cityPlaceholder}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#141312]/90 px-3.5 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-state"
                    className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.sellerLogin.stateLabel}
                  </label>
                  <select
                    id="edit-state"
                    required
                    value={editState}
                    onChange={(e) => setEditState(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#141312]/90 px-3.5 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none cursor-pointer"
                  >
                    <option
                      value=""
                      className="bg-[#1c1a18] text-[#faf7f2]/60"
                    >
                      {t.sellerLogin.statePlaceholder}
                    </option>
                    {INDIAN_STATES_AND_UTS.map((stateName) => (
                      <option
                        key={stateName}
                        value={stateName}
                        className="bg-[#1c1a18] text-[#faf7f2]"
                      >
                        {stateName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-phone"
                    className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.sellerLogin.phoneLabel}
                  </label>
                  <input
                    id="edit-phone"
                    type="tel"
                    required
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#141312]/90 px-3.5 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-upi"
                    className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <IndianRupee className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.sellerLogin.upiLabel}
                  </label>
                  <input
                    id="edit-upi"
                    type="text"
                    value={editUpi}
                    onChange={(e) => setEditUpi(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#141312]/90 px-3.5 font-mono text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#e2c48d]">
                    {t.sellerLogin.shopPhotoLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => shopPhotoRef.current?.click()}
                    className="min-h-[44px] w-full rounded-xl border border-dashed border-[#e2c48d]/35 bg-[#141312] px-3 text-xs text-[#faf7f2]/80 hover:border-[#f08046] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.sellerLogin.uploadTap}
                  </button>
                  <input
                    ref={shopPhotoRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      void handleModalPhotoUpload(e.target.files?.[0], "shop")
                    }
                    className="sr-only"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#e2c48d]">
                    {t.sellerLogin.workplacePhotoLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => workplacePhotoRef.current?.click()}
                    className="min-h-[44px] w-full rounded-xl border border-dashed border-[#e2c48d]/35 bg-[#141312] px-3 text-xs text-[#faf7f2]/80 hover:border-[#f08046] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.sellerLogin.uploadTap}
                  </button>
                  <input
                    ref={workplacePhotoRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      void handleModalPhotoUpload(
                        e.target.files?.[0],
                        "workplace"
                      )
                    }
                    className="sr-only"
                  />
                </div>
              </div>

              {editError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-2.5 text-xs font-medium text-red-200"
                >
                  {editError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditShopOpen(false)}
                  className="min-h-[46px] rounded-2xl border border-white/15 bg-[#141312] px-4 text-xs sm:text-sm font-semibold text-[#faf7f2]/80 hover:border-[#e2c48d]/45 cursor-pointer"
                >
                  {t.yourStore.editModalCancel}
                </button>
                <button
                  type="submit"
                  data-testid="save-shop-details-btn"
                  className="min-h-[46px] rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-4 text-xs sm:text-sm font-bold text-[#141312] shadow-lg hover:brightness-105 cursor-pointer"
                >
                  {t.yourStore.editModalSave}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Store Confirmation Modal */}
      {confirmDeleteOpen && seller && effectiveStoreMeta && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setConfirmDeleteOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            data-testid="remove-seller-modal"
            aria-label={t.dangerZone.sellerModalTitle}
            className="relative z-10 w-full max-w-md rounded-3xl border border-red-400/45 bg-[#1c1a18]/95 p-6 sm:p-7 backdrop-blur-xl shadow-2xl space-y-5 text-center"
          >
            <button
              type="button"
              onClick={() => setConfirmDeleteOpen(false)}
              aria-label={t.dangerZone.cancelBtn}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#141312] text-[#faf7f2]/75 hover:text-[#faf7f2] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-red-400/45 bg-red-500/15 text-red-300">
              <AlertTriangle className="h-6 w-6" />
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl font-semibold text-[#faf7f2]">
                {t.dangerZone.sellerModalTitle}
              </h3>
              <p className="text-sm leading-relaxed text-[#faf7f2]/80">
                {t.dangerZone.sellerModalDesc}
              </p>
            </div>

            <div className="space-y-2 text-left">
              <label
                htmlFor="confirm-delete-store-input"
                className="block text-xs font-semibold text-[#e2c48d]"
              >
                {t.yourStore.typeToConfirmLabel}:{" "}
                <span className="font-mono text-[#faf7f2]">
                  {effectiveStoreMeta.storeName}
                </span>
              </label>
              <input
                id="confirm-delete-store-input"
                data-testid="confirm-delete-store-input"
                type="text"
                value={confirmDeleteTypedName}
                onChange={(e) => setConfirmDeleteTypedName(e.target.value)}
                placeholder={t.yourStore.typeToConfirmPlaceholder}
                className="min-h-[44px] w-full rounded-xl border border-red-400/40 bg-[#141312] px-3.5 text-sm text-[#faf7f2] focus:border-red-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(false)}
                className="min-h-[46px] rounded-2xl border border-white/15 bg-[#141312] px-4 text-xs sm:text-sm font-semibold text-[#faf7f2]/85 hover:border-[#e2c48d]/45 cursor-pointer"
              >
                {t.dangerZone.cancelBtn}
              </button>
              <button
                type="button"
                data-testid="confirm-remove-seller-btn"
                disabled={
                  confirmDeleteTypedName.trim().toLowerCase() !==
                  effectiveStoreMeta.storeName.trim().toLowerCase()
                }
                onClick={() => {
                  removeSellerStoreAndAccount(seller);
                  setConfirmDeleteOpen(false);
                  pushFlashToast(t.dangerZone.sellerRemovedToast);
                  router.push("/");
                }}
                className={`min-h-[46px] rounded-2xl px-4 text-xs sm:text-sm font-bold shadow-lg transition-all ${
                  confirmDeleteTypedName.trim().toLowerCase() ===
                  effectiveStoreMeta.storeName.trim().toLowerCase()
                    ? "bg-gradient-to-r from-red-500 to-[#f08046] text-white hover:brightness-110 cursor-pointer"
                    : "bg-white/10 text-[#faf7f2]/40 cursor-not-allowed"
                }`}
              >
                {t.dangerZone.confirmRemoveSellerBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Fair-Price Check Modal */}
      {(() => {
        const inspectedItem = openPriceCheckId
          ? sellerItems.find((it) => it.id === openPriceCheckId) ?? null
          : null;
        if (!inspectedItem) return null;

        const title = getLocalizedTitle(inspectedItem, language);
        const currentPrice =
          inspectedItem.customAskingPrice ??
          inspectedItem.pricing.recommendedFloor;
        const fairFloor = inspectedItem.pricing.recommendedFloor;
        const middlemanPayout = Math.max(
          100,
          inspectedItem.pricing.localFairPrice || Math.round(fairFloor * 0.5)
        );
        const rawCost = Math.round(inspectedItem.pricing.materialCost || 0);
        const laborCost = Math.round(inspectedItem.pricing.fairLaborValue || 0);
        const shippingPackCost = Math.round(currentPrice * 0.08);
        const netPayout = Math.round(currentPrice * 0.92);
        const extraEarnings = Math.max(0, fairFloor - middlemanPayout);
        const suggestedOptimal = Math.max(
          fairFloor,
          Math.round((fairFloor * 1.08) / 10) * 10
        );

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              onClick={() => setOpenPriceCheckId(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <div
              role="dialog"
              aria-modal="true"
              data-testid="fair-price-check-modal"
              aria-label={`${t.yourStore.fairPriceCheckBtn}: ${title}`}
              className="relative z-10 w-full max-w-lg rounded-3xl border border-[#e2c48d]/35 bg-[#1c1a18]/95 p-6 sm:p-7 backdrop-blur-xl shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
                <div className="space-y-1 min-w-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f08046]/45 bg-[#f08046]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#f08046]">
                    <Coins className="h-3 w-3" />
                    {t.yourStore.fairPriceCheckBtn}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#faf7f2] leading-snug">
                    {title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenPriceCheckId(null)}
                  aria-label={t.dangerZone.cancelBtn}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#141312] text-[#faf7f2]/75 hover:text-[#faf7f2] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="rounded-2xl border border-white/10 bg-[#141312]/90 p-3.5 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[#faf7f2]">
                        {t.fairPricingDrawer.rawMaterialLabel}
                      </p>
                      <p className="text-[11px] text-[#faf7f2]/60">
                        {inspectedItem.materialsDetected.slice(0, 2).join(" · ")}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#e2c48d]">
                      {formatInr(rawCost)}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 border-t border-white/10 pt-2.5">
                    <div>
                      <p className="font-semibold text-[#faf7f2]">
                        {t.fairPricingDrawer.craftLaborLabel}
                      </p>
                      <p className="text-[11px] text-[#faf7f2]/60">
                        {inspectedItem.estimatedLaborHours} {t.yourStore.hoursShortLabel} × ₹
                        {inspectedItem.pricing.fairHourlyRate}
                        {t.fairPrice.perHourSuffix} {t.yourStore.fairWageLabel}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#f08046]">
                      {formatInr(laborCost)}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 border-t border-white/10 pt-2.5">
                    <div>
                      <p className="font-semibold text-[#faf7f2]">
                        {t.yourStore.packagingShippingLabel}
                      </p>
                      <p className="text-[11px] text-[#faf7f2]/60">
                        {t.yourStore.payoutFeeBreakdown}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#faf7f2]/85">
                      {formatInr(shippingPackCost)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-3.5 space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                      {t.yourStore.recommendedFairPriceLabel}
                    </p>
                    <p className="font-display text-2xl font-bold text-[#faf7f2]">
                      {formatInr(fairFloor)}
                    </p>
                    <p className="text-[10px] text-emerald-300">
                      {t.yourStore.netPayoutPerSaleLabel}:{" "}
                      {formatInr(netPayout)}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-[#141312]/90 p-3.5 space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#faf7f2]/60">
                      {t.yourStore.middlemanPayoutLabel}
                    </p>
                    <p className="font-display text-2xl font-bold text-[#faf7f2]/60 line-through">
                      {formatInr(middlemanPayout)}
                    </p>
                    <p className="text-[10px] font-semibold text-[#e2c48d]">
                      +{formatInr(extraEarnings)}{" "}
                      {t.yourStore.extraEarningsLabel}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setOpenPriceCheckId(null)}
                  className="min-h-[44px] rounded-2xl border border-white/15 bg-[#141312] px-4 text-xs font-semibold text-[#faf7f2]/85 hover:border-[#e2c48d]/45 cursor-pointer"
                >
                  {t.shops.drawerClose}
                </button>
                <button
                  type="button"
                  data-testid="modal-apply-copilot-price-btn"
                  onClick={() => {
                    const targetPrice =
                      currentPrice < fairFloor ? fairFloor : suggestedOptimal;
                    updateStoreItemOverride(inspectedItem.id, {
                      customPrice: targetPrice,
                    });
                    setOpenPriceCheckId(null);
                    pushFlashToast(
                      `${t.yourStore.priceUpdatedToastPrefix} ${formatInr(
                        targetPrice
                      )} ${t.yourStore.priceUpdatedToastSuffix}`
                    );
                  }}
                  className="min-h-[44px] rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-4 text-xs font-bold text-[#141312] shadow-lg hover:brightness-105 cursor-pointer"
                >
                  {t.yourStore.applyCoPilotPriceBtn} (
                  {formatInr(
                    currentPrice < fairFloor ? fairFloor : suggestedOptimal
                  )}
                  )
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
