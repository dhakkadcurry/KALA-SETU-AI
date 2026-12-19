"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  Lock,
  LogIn,
  MapPin,
  Minus,
  Package,
  PackageCheck,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  User,
} from "lucide-react";
import CraftImage from "./CraftImage";
import { DirectOrderTrustStrip } from "./DirectOrderTrustStrip";
import { FairPricingTransparencyCard } from "./FairPricingTransparencyCard";
import Handicrafts3DScene from "./Handicrafts3DScene";
import Navbar from "./Navbar";
import { useLowDataMode } from "@/lib/preferences";
import { useLanguage } from "@/context/LanguageContext";
import { INDIAN_STATES_AND_UTS } from "@/data/indian_states";
import { SAMPLE_SHOPS } from "@/data/sample_shops";
import {
  saveOrderRecordWithIdempotency,
  switchToSavedSession,
  updateBuyerProfileDetails,
  useBuyerProfile,
  useCustomSellerStores,
  useRemovedStoreIds,
  useSavedSessions,
  useSellerStoreOverrides,
  useStoreItemOverrides,
} from "@/lib/authStore";
import { formatInr, normalizeIndianPhone } from "@/lib/pricing";
import { loadStorefront, sellerProfileToShopListing } from "@/lib/storefront";
import {
  GeneratedListing,
  OrderRecord,
  PaymentMethod,
  ShopListing,
} from "@/lib/types";

export default function PlaceOrderClient() {
  const searchParams = useSearchParams();
  const { language, t } = useLanguage();
  const [lowDataMode] = useLowDataMode();
  const buyer = useBuyerProfile();
  const customStores = useCustomSellerStores();
  const removedStoreIds = useRemovedStoreIds();
  const storeOverrides = useSellerStoreOverrides();
  const itemOverrides = useStoreItemOverrides();
  const removedSet = new Set(removedStoreIds);
  const savedSessions = useSavedSessions();
  const savedBuyers = savedSessions.filter((s) => s.role === "buyer");

  const firstActiveSample =
    SAMPLE_SHOPS.find(
      (s) => !removedSet.has(s.id) && (!s.sellerId || !removedSet.has(s.sellerId))
    ) ?? SAMPLE_SHOPS[0];

  const itemId = searchParams.get("item") || firstActiveSample.id;
  const rawQty = Number(searchParams.get("qty") || "1");
  const initialQty =
    Number.isFinite(rawQty) && rawQty >= 1 && rawQty <= 50
      ? Math.floor(rawQty)
      : 1;

  const customMatch = customStores.find(
    (s) => s.id === itemId && !removedSet.has(s.id)
  );
  const sampleMatch = SAMPLE_SHOPS.find(
    (s) =>
      s.id === itemId &&
      !removedSet.has(s.id) &&
      (!s.sellerId || !removedSet.has(s.sellerId))
  );
  const syncFallback: GeneratedListing = customMatch
    ? sellerProfileToShopListing(customMatch)
    : sampleMatch ?? firstActiveSample;

  const [asyncListing, setAsyncListing] = useState<GeneratedListing | null>(
    null
  );
  const [quantity, setQuantity] = useState<number>(initialQty);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");

  // Prefilled from logged-in Buyer Profile, yet directly editable on the spot
  const [fullNameOverride, setFullNameOverride] = useState<string | null>(null);
  const [phoneOverride, setPhoneOverride] = useState<string | null>(null);
  const [addressOverride, setAddressOverride] = useState<string | null>(null);
  const [stateOverride, setStateOverride] = useState<string | null>(null);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(
    null
  );

  // Unique per-checkout session idempotency key generated on submit to prevent duplicates while keeping SSR render pure
  const submissionKeyRef = useRef<string | null>(null);
  const submittedGuardRef = useRef(false);

  useEffect(() => {
    let active = true;
    if (sampleMatch || customMatch) return;

    async function resolveAsync() {
      const loaded = await loadStorefront(itemId);
      if (active && loaded) {
        setAsyncListing(loaded);
      }
    }
    void resolveAsync();
    return () => {
      active = false;
    };
  }, [itemId, sampleMatch, customMatch]);

  const item = asyncListing ?? syncFallback;

  const shopMeta = (item as ShopListing).localizedMeta?.[language];
  const displayTitle =
    shopMeta?.title ??
    item.translations.byLanguage?.[language]?.title ??
    (language === "hi"
      ? item.translations.hi.title
      : item.translations.en.title) ??
    item.productTitle;
  const displayStoreName =
    storeOverrides[item.sellerId ?? item.id]?.storeName ??
    shopMeta?.artisanName ??
    item.artisanName;
  const displayImage =
    item.photos?.warmStudioDataUrl ||
    item.photos?.whiteCatalogDataUrl ||
    item.photos?.rawDataUrl ||
    "/samples/terracotta-diya.jpg";
  const itemOverridePrice = itemOverrides[item.id]?.customPrice;
  const unitPrice =
    typeof itemOverridePrice === "number"
      ? itemOverridePrice
      : item.customAskingPrice ?? item.pricing.recommendedFloor;
  const totalAmount = unitPrice * quantity;

  const customerName = fullNameOverride ?? buyer?.fullName ?? "";
  const customerPhone = phoneOverride ?? buyer?.phone ?? "";
  const deliveryAddress = addressOverride ?? buyer?.address ?? "";
  const deliveryState = stateOverride ?? buyer?.state ?? "";

  const paymentLabel =
    paymentMethod === "upi"
      ? t.placeOrder.paymentUpiTitle
      : paymentMethod === "cod"
      ? t.placeOrder.paymentCodTitle
      : t.placeOrder.paymentCardTitle;

  const loginRedirectUrl = `/login?tab=register-buyer&redirect=${encodeURIComponent(
    `/place-order?item=${item.id}&qty=${quantity}`
  )}`;

  const handleQuickSwitchBuyer = (email: string) => {
    setErrorMsg(null);
    switchToSavedSession(email);
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || submittedGuardRef.current) return;
    setErrorMsg(null);

    if (!buyer) {
      setErrorMsg(t.placeOrder.guestPromptDesc);
      return;
    }

    const cleanPhone = normalizeIndianPhone(customerPhone);
    if (
      !customerName.trim() ||
      cleanPhone.length < 10 ||
      !deliveryAddress.trim() ||
      !deliveryState.trim()
    ) {
      setErrorMsg(t.placeOrder.validationRequired);
      return;
    }

    submittedGuardRef.current = true;
    setIsSubmitting(true);

    // Sync any on-the-spot address updates directly to the Buyer's profile (preserving email & password)
    updateBuyerProfileDetails({
      fullName: customerName.trim(),
      phone: cleanPhone,
      address: deliveryAddress.trim(),
      state: deliveryState.trim(),
    });

    const submissionKey =
      submissionKeyRef.current ??
      `req-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    submissionKeyRef.current = submissionKey;

    const nowIso = new Date().toISOString();
    const record: OrderRecord = {
      orderId: `KS-ORD-${Date.now().toString(36).toUpperCase()}`,
      buyerEmail: buyer.email,
      sellerId: item.sellerId,
      createdAt: nowIso,
      itemId: item.id,
      itemTitle: displayTitle,
      storeName: displayStoreName,
      itemImage: displayImage,
      quantity,
      unitPrice,
      totalAmount,
      customerName: customerName.trim(),
      customerPhone: cleanPhone,
      deliveryAddress: deliveryAddress.trim(),
      deliveryState: deliveryState.trim(),
      paymentMethod,
      trackingStep: 0,
      clientRequestKey: submissionKey,
    };

    const { order: savedRecord } = saveOrderRecordWithIdempotency(
      record,
      submissionKey
    );
    setConfirmedOrder(savedRecord);
    setIsSubmitting(false);

    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (confirmedOrder) {
    const confirmedPaymentLabel =
      confirmedOrder.paymentMethod === "upi"
        ? t.placeOrder.paymentUpiTitle
        : confirmedOrder.paymentMethod === "cod"
        ? t.placeOrder.paymentCodTitle
        : t.placeOrder.paymentCardTitle;

    return (
      <div className="relative min-h-screen text-[#faf7f2]">
        <Handicrafts3DScene compact />
        <Navbar activeTab="shops" />

        <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
          <section className="rounded-3xl border border-emerald-400/40 bg-[#1c1a18]/90 p-7 sm:p-10 backdrop-blur-xl shadow-2xl space-y-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-400">
              <PackageCheck className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t.placeOrder.confirmedBadge}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#faf7f2]">
                {t.placeOrder.confirmedTitle}
              </h1>
              <p className="text-sm text-[#faf7f2]/75 max-w-md mx-auto">
                {t.placeOrder.confirmedSubtitle}
              </p>
            </div>

            <div className="rounded-2xl border border-[#e2c48d]/25 bg-[#141312]/90 p-5 text-left space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <span className="text-xs font-semibold text-[#faf7f2]/65">
                  {t.placeOrder.orderIdLabel}
                </span>
                <span
                  data-testid="confirmed-order-id"
                  className="font-mono text-sm font-bold text-[#e2c48d]"
                >
                  {confirmedOrder.orderId}
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/15">
                  <CraftImage
                    src={confirmedOrder.itemImage}
                    alt={confirmedOrder.itemTitle}
                    fill
                    sizes="64px"
                    lowData={lowDataMode}
                    fallbackLabel={confirmedOrder.itemTitle}
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-base font-semibold text-[#faf7f2]">
                    {confirmedOrder.itemTitle}
                  </p>
                  <p className="truncate text-xs text-[#e2c48d]">
                    {confirmedOrder.storeName} · {confirmedOrder.quantity}x{" "}
                    {formatInr(confirmedOrder.unitPrice)}
                  </p>
                </div>
                <span className="font-display text-xl font-bold text-[#faf7f2]">
                  {formatInr(confirmedOrder.totalAmount)}
                </span>
              </div>

              <div className="grid gap-3 border-t border-white/10 pt-3 sm:grid-cols-2 text-xs">
                <div>
                  <p className="font-semibold text-[#e2c48d] mb-1">
                    {t.placeOrder.deliverToLabel}
                  </p>
                  <p className="font-bold text-[#faf7f2]">
                    {confirmedOrder.customerName}
                  </p>
                  <p className="text-[#faf7f2]/75">
                    {confirmedOrder.customerPhone}
                  </p>
                  <p className="text-[#faf7f2]/75 mt-1">
                    {confirmedOrder.deliveryAddress},{" "}
                    {confirmedOrder.deliveryState}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#e2c48d] mb-1">
                    {t.placeOrder.paymentUsedLabel}
                  </p>
                  <p className="font-bold text-[#faf7f2]">
                    {confirmedPaymentLabel}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#e2c48d]">
                    {confirmedOrder.buyerEmail}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/profile"
                className="min-h-[50px] flex-1 rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-6 text-sm font-bold text-[#141312] flex items-center justify-center gap-2 hover:brightness-105"
              >
                <Package className="h-4 w-4" />
                {t.placeOrder.trackOrdersBtn}
              </Link>
              <Link
                href="/"
                className="min-h-[50px] rounded-2xl border border-[#e2c48d]/35 bg-[#141312] px-5 text-xs font-semibold text-[#e2c48d] flex items-center justify-center gap-2 hover:bg-[#e2c48d]/15"
              >
                {t.placeOrder.returnToBuyers}
              </Link>
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-[#faf7f2]">
      <Handicrafts3DScene compact />
      <Navbar activeTab="shops" />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12 space-y-6">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-[#1c1a18]/80 px-4 text-xs font-semibold text-[#faf7f2] hover:border-[#e2c48d]/50"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#f08046]" />
          {t.placeOrder.backToBuyers}
        </Link>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e2c48d]/30 bg-[#1c1a18]/85 px-3.5 py-1 text-xs font-semibold text-[#e2c48d]">
            <ShoppingBag className="h-3.5 w-3.5 text-[#f08046]" />
            {t.placeOrder.eyebrow}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#faf7f2]">
            {t.placeOrder.title}
          </h1>
          <p className="text-sm text-[#faf7f2]/75 max-w-2xl">
            {t.placeOrder.subtitle}
          </p>
        </div>

        {/* Guest Auth Prompt to keep every placed order linked to a Buyer Email */}
        {!buyer && (
          <section
            data-testid="guest-checkout-auth-prompt"
            className="rounded-3xl border border-[#f08046]/55 bg-gradient-to-r from-[#f08046]/15 via-[#1c1a18]/95 to-[#e2c48d]/15 p-5 sm:p-6 backdrop-blur-xl shadow-xl space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f08046]/20 border border-[#f08046]/45 text-[#f08046]">
                  <Lock className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display text-lg font-semibold text-[#faf7f2]">
                    {t.placeOrder.guestPromptTitle}
                  </h2>
                  <p className="text-xs text-[#faf7f2]/75 max-w-xl">
                    {t.placeOrder.guestPromptDesc}
                  </p>
                </div>
              </div>

              <Link
                href={loginRedirectUrl}
                className="min-h-[44px] shrink-0 rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-5 text-xs font-bold text-[#141312] flex items-center justify-center gap-1.5 hover:brightness-105"
              >
                <LogIn className="h-4 w-4" />
                {t.placeOrder.guestLoginBtn}
              </Link>
            </div>

            {savedBuyers.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                <span className="text-[11px] font-semibold text-[#e2c48d]">
                  {t.placeOrder.guestOrDemoLabel}
                </span>
                {savedBuyers.map((savedBuyer) => (
                  <button
                    key={savedBuyer.email}
                    type="button"
                    onClick={() => handleQuickSwitchBuyer(savedBuyer.email)}
                    className="min-h-[36px] rounded-xl border border-[#e2c48d]/35 bg-[#141312]/90 px-3 text-xs font-semibold text-[#faf7f2] hover:border-[#f08046] hover:text-[#e2c48d] cursor-pointer"
                  >
                    {savedBuyer.name} ({savedBuyer.email})
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        <form
          onSubmit={handleConfirmOrder}
          className="grid gap-8 lg:grid-cols-12 items-start"
        >
          {/* Left 7 Cols: Editable Customer Delivery Details + Payment Method */}
          <div className="lg:col-span-7 space-y-6">
            <section className="rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 sm:p-7 backdrop-blur-xl shadow-xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-semibold text-[#faf7f2]">
                  {t.placeOrder.deliveryTitle}
                </h2>
                {buyer && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    {t.placeOrder.prefilledBadge}
                  </span>
                )}
              </div>

              <p className="text-xs text-[#faf7f2]/65">
                {t.placeOrder.editableHint}
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkout-full-name"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <User className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.placeOrder.fullNameLabel}
                  </label>
                  <input
                    id="checkout-full-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setFullNameOverride(e.target.value)}
                    placeholder={t.buyerLogin.fullNamePlaceholder}
                    className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.placeOrder.phoneLabel}
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setPhoneOverride(e.target.value)}
                    placeholder={t.buyerLogin.phonePlaceholder}
                    className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                  {t.placeOrder.addressLabel}
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  required
                  value={deliveryAddress}
                  onChange={(e) => setAddressOverride(e.target.value)}
                  placeholder={t.buyerLogin.addressPlaceholder}
                  className="w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 py-3 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-state"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                  {t.placeOrder.stateLabel}
                </label>
                <select
                  id="checkout-state"
                  required
                  value={deliveryState}
                  onChange={(e) => setStateOverride(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none cursor-pointer"
                >
                  <option value="" className="bg-[#1c1a18] text-[#faf7f2]/60">
                    {t.placeOrder.statePlaceholder}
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
            </section>

            {/* Payment Method Selection */}
            <section className="rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 sm:p-7 backdrop-blur-xl shadow-xl space-y-4">
              <h2 className="font-display text-xl font-semibold text-[#faf7f2]">
                {t.placeOrder.paymentTitle}
              </h2>

              <div className="grid gap-3">
                {[
                  {
                    id: "upi" as PaymentMethod,
                    title: t.placeOrder.paymentUpiTitle,
                    desc: t.placeOrder.paymentUpiDesc,
                    icon: Smartphone,
                  },
                  {
                    id: "cod" as PaymentMethod,
                    title: t.placeOrder.paymentCodTitle,
                    desc: t.placeOrder.paymentCodDesc,
                    icon: Banknote,
                  },
                  {
                    id: "card" as PaymentMethod,
                    title: t.placeOrder.paymentCardTitle,
                    desc: t.placeOrder.paymentCardDesc,
                    icon: CreditCard,
                  },
                ].map((option) => {
                  const Icon = option.icon;
                  const active = paymentMethod === option.id;
                  return (
                    <label
                      key={option.id}
                      className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition-all ${
                        active
                          ? "border-[#f08046] bg-[#f08046]/15 shadow-md"
                          : "border-white/15 bg-[#141312]/80 hover:border-[#e2c48d]/45"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={option.id}
                        checked={active}
                        onChange={() => setPaymentMethod(option.id)}
                        className="sr-only"
                      />
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                          active
                            ? "bg-[#f08046] text-[#141312]"
                            : "bg-white/10 text-[#e2c48d]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-[#faf7f2]">
                          {option.title}
                        </p>
                        <p className="text-xs text-[#faf7f2]/70">
                          {option.desc}
                        </p>
                      </div>
                      <div
                        className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                          active
                            ? "border-[#f08046] bg-[#f08046]"
                            : "border-white/30"
                        }`}
                      >
                        {active && (
                          <div className="h-2 w-2 rounded-full bg-[#141312]" />
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
            {/* Direct-Order Trust Strip */}
            <DirectOrderTrustStrip compact />
          </div>

          {/* Right 5 Cols: Order Summary + Confirm Order */}
          <aside className="lg:col-span-5 rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/90 p-5 sm:p-7 backdrop-blur-xl shadow-2xl space-y-5 lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-semibold text-[#faf7f2] border-b border-white/10 pb-3">
              {t.placeOrder.summaryTitle}
            </h2>

            <div className="flex items-start gap-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#e2c48d]/25 bg-[#141312]">
                <CraftImage
                  src={displayImage}
                  alt={displayTitle}
                  fill
                  sizes="96px"
                  lowData={lowDataMode}
                  fallbackLabel={displayTitle}
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#e2c48d]">
                  <Store className="h-3 w-3 text-[#f08046]" />
                  {displayStoreName}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#faf7f2] leading-snug">
                  {displayTitle}
                </h3>
                <p className="text-xs text-[#faf7f2]/65">
                  {t.placeOrder.unitPriceLabel}: {formatInr(unitPrice)}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#141312]/80 px-4 py-3">
              <span className="text-xs font-semibold text-[#faf7f2]/85">
                {t.placeOrder.quantityLabel}
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#1c1a18] text-[#faf7f2] hover:border-[#f08046]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span
                  data-testid="order-quantity-value"
                  className="w-8 text-center font-mono text-sm font-bold text-[#e2c48d]"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(50, q + 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#1c1a18] text-[#faf7f2] hover:border-[#f08046]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4 text-sm">
              <div className="flex items-center justify-between text-xs text-[#faf7f2]/70">
                <span>{t.placeOrder.paymentUsedLabel}</span>
                <span className="font-semibold text-[#e2c48d]">
                  {paymentLabel}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-semibold text-[#faf7f2]">
                  {t.placeOrder.totalLabel}
                </span>
                <span
                  data-testid="order-total-amount"
                  className="font-display text-3xl font-bold text-[#faf7f2]"
                >
                  {formatInr(totalAmount)}
                </span>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-xs font-medium text-red-200"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={!buyer || isSubmitting}
              className={`min-h-[54px] w-full rounded-2xl px-6 text-base font-bold shadow-[0_12px_36px_rgba(240,128,70,0.3)] flex items-center justify-center gap-2 transition-all ${
                !buyer || isSubmitting
                  ? "bg-white/15 text-[#faf7f2]/45 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312] hover:brightness-105 cursor-pointer"
              }`}
            >
              <Sparkles className="h-5 w-5" />
              {t.placeOrder.confirmBtn}
            </button>

            {item?.pricing && (
              <FairPricingTransparencyCard
                pricing={item.pricing}
                estimatedLaborHours={item.estimatedLaborHours}
                mode={item.mode}
                askingPrice={unitPrice}
                collapsible
                defaultOpen={false}
              />
            )}

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#faf7f2]/55">
              <ShieldCheck className="h-3.5 w-3.5 text-[#f08046]" />
              {t.placeOrder.duplicateGuardNote}
            </p>
          </aside>
        </form>
      </main>
    </div>
  );
}
