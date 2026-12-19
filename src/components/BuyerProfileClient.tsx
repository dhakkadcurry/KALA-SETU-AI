"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Home,
  Lock,
  Mail,
  MapPin,
  Package,
  PackageCheck,
  Phone,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Store,
  Trash2,
  Truck,
  User,
  X,
} from "lucide-react";
import Handicrafts3DScene from "./Handicrafts3DScene";
import Navbar from "./Navbar";
import { useLanguage } from "@/context/LanguageContext";
import { INDIAN_STATES_AND_UTS } from "@/data/indian_states";
import {
  advanceOrderTrackingStep,
  pushFlashToast,
  removeBuyerAccount,
  updateBuyerProfileDetails,
  useBuyerOrders,
  useBuyerProfile,
  useSellerProfile,
} from "@/lib/authStore";
import { formatInr, normalizeIndianPhone } from "@/lib/pricing";

const STEP_ICONS = [PackageCheck, Package, Truck, Home];

export default function BuyerProfileClient() {
  const router = useRouter();
  const { t } = useLanguage();
  const buyer = useBuyerProfile();
  const seller = useSellerProfile();
  const orders = useBuyerOrders(buyer?.email);

  const [fullNameOverride, setFullNameOverride] = useState<string | null>(null);
  const [phoneOverride, setPhoneOverride] = useState<string | null>(null);
  const [addressOverride, setAddressOverride] = useState<string | null>(null);
  const [stateOverride, setStateOverride] = useState<string | null>(null);
  const [savedToast, setSavedToast] = useState(false);
  const [confirmRemoveOpen, setConfirmRemoveOpen] = useState(false);

  const fullName = fullNameOverride ?? buyer?.fullName ?? "";
  const phone = phoneOverride ?? buyer?.phone ?? "";
  const address = addressOverride ?? buyer?.address ?? "";
  const state = stateOverride ?? buyer?.state ?? "";

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyer) return;
    const cleanPhone = normalizeIndianPhone(phone);
    if (
      !fullName.trim() ||
      cleanPhone.length < 10 ||
      !address.trim() ||
      !state.trim()
    ) {
      return;
    }

    updateBuyerProfileDetails({
      fullName: fullName.trim(),
      phone: cleanPhone,
      address: address.trim(),
      state: state.trim(),
    });
    setFullNameOverride(null);
    setPhoneOverride(null);
    setAddressOverride(null);
    setStateOverride(null);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="relative min-h-screen text-[#faf7f2]">
      <Handicrafts3DScene compact />
      <Navbar activeTab="shops" />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12 space-y-6">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-[#1c1a18]/80 px-4 text-xs font-semibold text-[#faf7f2] hover:border-[#e2c48d]/50"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#f08046]" />
          {t.storefront.backToBuyers}
        </Link>

        {/* Strictly Buyer-Only Gate (Hidden for Guests and Sellers) */}
        {!buyer ? (
          <section
            data-testid="buyer-only-guard"
            className="mx-auto max-w-xl rounded-3xl border border-[#e2c48d]/30 bg-[#1c1a18]/90 p-8 sm:p-10 text-center backdrop-blur-xl shadow-2xl space-y-5"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#f08046]/40 bg-[#f08046]/15 text-[#f08046]">
              <Lock className="h-6 w-6" />
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#faf7f2]">
                {t.buyerProfile.guardTitle}
              </h1>
              <p className="text-sm text-[#faf7f2]/75">
                {t.buyerProfile.guardDesc}
              </p>
              {seller && (
                <p className="text-xs font-semibold text-[#e2c48d]">
                  ({t.nav.roleSeller}: {seller.storeName})
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
              <Link
                href="/login?redirect=/profile"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-6 text-sm font-bold text-[#141312] shadow-lg hover:brightness-105"
              >
                <ShoppingBag className="h-4 w-4" />
                {t.buyerProfile.guardLoginBtn}
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-white/15 bg-[#141312] px-5 text-xs font-semibold text-[#faf7f2]/85 hover:border-[#e2c48d]/45"
              >
                {t.buyerProfile.exploreCta}
              </Link>
            </div>
          </section>
        ) : (
          <>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e2c48d]/30 bg-[#1c1a18]/85 px-3.5 py-1 text-xs font-semibold text-[#e2c48d]">
                <Package className="h-3.5 w-3.5 text-[#f08046]" />
                {t.buyerProfile.eyebrow}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#faf7f2]">
                {t.buyerProfile.title}
              </h1>
              <p className="text-sm text-[#faf7f2]/75 max-w-2xl">
                {t.buyerProfile.subtitle}
              </p>
            </div>

            <div className="grid gap-7 lg:grid-cols-12 items-start">
              {/* Left 4 Columns: Editable Buyer Delivery Details */}
              <section className="lg:col-span-4 rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 sm:p-6 backdrop-blur-xl shadow-xl space-y-5">
                <h2 className="font-display text-xl font-semibold text-[#faf7f2] border-b border-white/10 pb-3">
                  {t.buyerProfile.detailsHeading}
                </h2>

                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div>
                    <label
                      htmlFor="profile-email"
                      className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.auth.emailLabel}
                    </label>
                    <input
                      id="profile-email"
                      type="email"
                      readOnly
                      value={buyer.email}
                      className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#141312]/60 px-3.5 text-sm text-[#faf7f2]/65 cursor-not-allowed"
                    />
                    <p className="mt-1 text-[10px] text-[#faf7f2]/50">
                      {t.buyerProfile.emailReadonlyHint}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="profile-full-name"
                      className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <User className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.buyerLogin.fullNameLabel}
                    </label>
                    <input
                      id="profile-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullNameOverride(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-3.5 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-phone"
                      className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.buyerLogin.phoneLabel}
                    </label>
                    <input
                      id="profile-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhoneOverride(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-3.5 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-address"
                      className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.buyerLogin.addressLabel}
                    </label>
                    <textarea
                      id="profile-address"
                      rows={3}
                      required
                      value={address}
                      onChange={(e) => setAddressOverride(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#141312]/85 px-3.5 py-2.5 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-state"
                      className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.buyerLogin.stateLabel}
                    </label>
                    <select
                      id="profile-state"
                      required
                      value={state}
                      onChange={(e) => setStateOverride(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-3.5 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none cursor-pointer"
                    >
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

                  {savedToast && (
                    <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      {t.buyerProfile.savedToast}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="min-h-[48px] w-full rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-4 text-xs sm:text-sm font-bold text-[#141312] hover:brightness-105 cursor-pointer"
                  >
                    {t.buyerProfile.saveChangesBtn}
                  </button>
                </form>
              </section>

              {/* Right 8 Columns: My Orders & 4-Step Live Order Tracking */}
              <section className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e2c48d]/20 bg-[#1c1a18]/80 px-5 py-4 backdrop-blur-md">
                  <h2 className="font-display text-xl font-semibold text-[#faf7f2]">
                    {t.buyerProfile.ordersHeading}
                  </h2>
                  <span className="rounded-full border border-[#e2c48d]/30 bg-[#141312] px-3 py-1 text-xs font-bold text-[#e2c48d]">
                    {orders.length}
                  </span>
                </div>

                {orders.length === 0 ? (
                  <div className="rounded-3xl border border-[#e2c48d]/20 bg-[#1c1a18]/85 p-10 text-center backdrop-blur-md space-y-4">
                    <Sparkles className="mx-auto h-8 w-8 text-[#f08046]" />
                    <h3 className="font-display text-2xl font-semibold text-[#faf7f2]">
                      {t.buyerProfile.ordersEmptyTitle}
                    </h3>
                    <p className="text-sm text-[#faf7f2]/70 max-w-md mx-auto">
                      {t.buyerProfile.ordersEmptyDesc}
                    </p>
                    <Link
                      href="/"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-6 text-sm font-bold text-[#141312]"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      {t.buyerProfile.exploreCta}
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => {
                      const currentStep = order.trackingStep ?? 0;
                      const isDelivered = currentStep >= 3;
                      const dateStr = order.createdAt.slice(0, 10);

                      return (
                        <article
                          key={order.orderId}
                          data-testid={`order-card-${order.orderId}`}
                          className="rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 sm:p-6 backdrop-blur-xl shadow-xl space-y-5"
                        >
                          {/* Top Summary Row */}
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                            <div className="space-y-0.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-sm font-bold text-[#e2c48d]">
                                  {order.orderId}
                                </span>
                                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#faf7f2]/80">
                                  {order.paymentMethod}
                                </span>
                              </div>
                              <p className="text-xs text-[#faf7f2]/60">
                                {t.buyerProfile.orderDateLabel}: {dateStr}
                              </p>
                            </div>

                            {!isDelivered ? (
                              <button
                                type="button"
                                onClick={() =>
                                  advanceOrderTrackingStep(order.orderId)
                                }
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#f08046]/50 bg-[#f08046]/15 px-3.5 text-xs font-bold text-[#f08046] hover:bg-[#f08046] hover:text-[#141312] transition-colors cursor-pointer"
                              >
                                <RefreshCw className="h-3.5 w-3.5" />
                                {t.buyerProfile.simulateNextBtn}
                              </button>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-xs font-bold text-emerald-300">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                {t.buyerProfile.trackingSteps[3]}
                              </span>
                            )}
                          </div>

                          {/* Product & Price Row */}
                          <div className="flex flex-wrap items-center gap-4">
                            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#141312]">
                              <Image
                                src={
                                  order.itemImage ||
                                  "/samples/terracotta-diya.jpg"
                                }
                                alt={order.itemTitle}
                                fill
                                sizes="80px"
                                className="object-cover"
                              />
                            </div>

                            <div className="min-w-0 flex-1 space-y-1">
                              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#e2c48d]">
                                <Store className="h-3 w-3 text-[#f08046]" />
                                {order.storeName}
                              </span>
                              <h3 className="font-display text-lg font-semibold text-[#faf7f2]">
                                {order.itemTitle}
                              </h3>
                              <p className="text-xs text-[#faf7f2]/70">
                                {t.placeOrder.quantityLabel}: {order.quantity} ·{" "}
                                {order.deliveryAddress}, {order.deliveryState}
                              </p>
                            </div>

                            <div className="text-right">
                              <p className="font-display text-2xl font-bold text-[#faf7f2]">
                                {formatInr(order.totalAmount)}
                              </p>
                              <Link
                                href={`/store/${order.itemId}`}
                                className="text-[11px] font-semibold text-[#f08046] hover:underline"
                              >
                                {t.placeOrder.viewStorefront}
                              </Link>
                            </div>
                          </div>

                          {/* 4-Step Live Order Tracking Timeline */}
                          <div className="rounded-2xl border border-white/10 bg-[#141312]/80 p-4 space-y-3">
                            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  isDelivered
                                    ? "bg-gradient-to-r from-[#f08046] to-emerald-400"
                                    : "bg-gradient-to-r from-[#f08046] to-[#e2c48d]"
                                }`}
                                style={{
                                  width: `${((currentStep + 1) / 4) * 100}%`,
                                }}
                              />
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                              {t.buyerProfile.trackingSteps.map(
                                (stepLabel, idx) => {
                                  const StepIcon = STEP_ICONS[idx];
                                  const reached = idx <= currentStep;
                                  const isCurrent = idx === currentStep;
                                  return (
                                    <div
                                      key={`${order.orderId}-step-${idx}`}
                                      data-step-active={reached ? "true" : "false"}
                                      className={`rounded-xl border px-2.5 py-2 transition-all flex items-start gap-2 ${
                                        isDelivered && reached
                                          ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                                          : isCurrent
                                          ? "border-[#f08046] bg-[#f08046]/15 text-[#faf7f2]"
                                          : reached
                                          ? "border-[#e2c48d]/35 bg-[#e2c48d]/10 text-[#e2c48d]"
                                          : "border-white/10 bg-[#1c1a18]/50 text-[#faf7f2]/45"
                                      }`}
                                    >
                                      <StepIcon
                                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                                          isDelivered && reached
                                            ? "text-emerald-400"
                                            : reached
                                            ? "text-[#f08046]"
                                            : "text-white/35"
                                        }`}
                                      />
                                      <span className="text-[11px] font-semibold leading-tight">
                                        {stepLabel}
                                      </span>
                                    </div>
                                  );
                                }
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>

            {/* Danger Zone: Remove Buyer Account */}
            <section
              data-testid="buyer-danger-zone"
              className="rounded-3xl border border-red-400/40 bg-[#231412]/80 p-6 sm:p-7 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-300">
                  <AlertTriangle className="h-4 w-4 text-[#f08046]" />
                  {t.dangerZone.title}
                </div>
                <p className="text-sm text-[#faf7f2]/75 max-w-2xl">
                  {t.dangerZone.buyerSectionDesc}
                </p>
              </div>

              <button
                type="button"
                data-testid="remove-buyer-account-btn"
                onClick={() => setConfirmRemoveOpen(true)}
                className="min-h-[46px] shrink-0 rounded-2xl border border-red-400/65 bg-red-500/10 px-5 text-xs sm:text-sm font-bold text-red-200 hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
                {t.dangerZone.removeBuyerBtn}
              </button>
            </section>
          </>
        )}
      </main>

      {confirmRemoveOpen && buyer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setConfirmRemoveOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            data-testid="remove-buyer-modal"
            aria-label={t.dangerZone.buyerModalTitle}
            className="relative z-10 w-full max-w-md rounded-3xl border border-red-400/45 bg-[#1c1a18]/95 p-6 sm:p-7 backdrop-blur-xl shadow-2xl space-y-5 text-center"
          >
            <button
              type="button"
              onClick={() => setConfirmRemoveOpen(false)}
              aria-label={t.dangerZone.cancelBtn}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#141312] text-[#faf7f2]/75 hover:text-[#faf7f2] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-red-400/45 bg-red-500/15 text-red-300">
              <AlertTriangle className="h-6 w-6" />
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#faf7f2]">
                {t.dangerZone.buyerModalTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#faf7f2]/80">
                {t.dangerZone.buyerModalDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setConfirmRemoveOpen(false)}
                className="min-h-[46px] rounded-2xl border border-white/15 bg-[#141312] px-4 text-xs sm:text-sm font-semibold text-[#faf7f2]/85 hover:border-[#e2c48d]/45 cursor-pointer"
              >
                {t.dangerZone.cancelBtn}
              </button>
              <button
                type="button"
                data-testid="confirm-remove-buyer-btn"
                onClick={() => {
                  removeBuyerAccount(buyer.email);
                  setConfirmRemoveOpen(false);
                  pushFlashToast(t.dangerZone.buyerRemovedToast);
                  router.push("/");
                }}
                className="min-h-[46px] rounded-2xl bg-gradient-to-r from-red-500 to-[#f08046] px-4 text-xs sm:text-sm font-bold text-white shadow-lg hover:brightness-110 cursor-pointer"
              >
                {t.dangerZone.confirmRemoveBuyerBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
