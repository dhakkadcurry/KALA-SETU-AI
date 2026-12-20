"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRightLeft,
  BadgeCheck,
  Building2,
  Camera,
  CheckCircle2,
  CreditCard,
  Hammer,
  ImagePlus,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Upload,
  User,
  UserPlus,
  X,
} from "lucide-react";
import Handicrafts3DScene from "./Handicrafts3DScene";
import Navbar from "./Navbar";
import { useLanguage } from "@/context/LanguageContext";
import { INDIAN_STATES_AND_UTS } from "@/data/indian_states";
import {
  authenticateUnified,
  maskAadhaarInput,
  registerBuyerAccount,
  registerSellerAccountAndStore,
  removeSavedSession,
  switchToSavedSession,
  useBuyerProfile,
  useSavedSessions,
  useSellerProfile,
} from "@/lib/authStore";
import { normalizeIndianPhone } from "@/lib/pricing";
import { compressImageToDataUrl } from "@/lib/studioPhoto";
import { BuyerProfile, SellerProfile } from "@/lib/types";

type AuthTab = "signin" | "register-buyer" | "register-seller";

interface UnifiedLoginClientProps {
  defaultRole?: "buyer" | "seller";
  defaultMode?: "signin" | "register";
}

export default function UnifiedLoginClient({
  defaultRole,
  defaultMode,
}: UnifiedLoginClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const existingBuyer = useBuyerProfile();
  const existingSeller = useSellerProfile();
  const savedSessions = useSavedSessions();

  const queryTab = searchParams.get("tab");
  const queryRole = searchParams.get("role") ?? defaultRole;
  const queryMode = searchParams.get("mode") ?? defaultMode;

  const initialTab: AuthTab =
    queryTab === "register-seller" ||
    (queryMode === "register" && queryRole === "seller")
      ? "register-seller"
      : queryTab === "register-buyer" ||
        (queryMode === "register" && queryRole !== "seller")
      ? "register-buyer"
      : "signin";

  const [tabOverride, setTabOverride] = useState<AuthTab | null>(null);
  const activeTab = tabOverride ?? initialTab;

  const rawRedirect = searchParams.get("redirect");
  const safeRedirect =
    rawRedirect && rawRedirect.startsWith("/") ? rawRedirect : null;

  // Sign In state
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");

  // Register Buyer state
  const [buyerFullName, setBuyerFullName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerPassword, setBuyerPassword] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [buyerAddress, setBuyerAddress] = useState("");
  const [buyerState, setBuyerState] = useState("");

  // Register Seller state — explicit, blank-by-default location inputs (no guessing/defaults)
  const [sellerFullName, setSellerFullName] = useState("");
  const [sellerEmail, setSellerEmail] = useState("");
  const [sellerPassword, setSellerPassword] = useState("");
  const [storeName, setStoreName] = useState("");
  const [workPieceName, setWorkPieceName] = useState("");
  const [sellerCity, setSellerCity] = useState("");
  const [sellerState, setSellerState] = useState("");
  const [sellerPhone, setSellerPhone] = useState("");
  const [sellerUpi, setSellerUpi] = useState("");
  const [aadhaarRaw, setAadhaarRaw] = useState("");

  const [shopPhoto, setShopPhoto] = useState("");
  const [workplacePhoto, setWorkplacePhoto] = useState("");
  const [workPiecePhotos, setWorkPiecePhotos] = useState<string[]>([]);

  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const aadhaarInfo = maskAadhaarInput(aadhaarRaw);

  const handleSinglePhoto = async (
    file: File | undefined,
    kind: "shop" | "workplace"
  ) => {
    if (!file || !file.type.startsWith("image/")) return;
    setUploadingField(kind);
    setErrorMsg(null);
    try {
      const { dataUrl } = await compressImageToDataUrl(file, 720, 0.78);
      if (kind === "shop") {
        setShopPhoto(dataUrl);
      } else {
        setWorkplacePhoto(dataUrl);
      }
    } catch {
      setErrorMsg(t.sellerLogin.validationPhotos);
    } finally {
      setUploadingField(null);
    }
  };

  const handleMultiWorkPiecePhotos = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingField("workpieces");
    setErrorMsg(null);
    try {
      const nextUrls: string[] = [];
      const limit = Math.min(files.length, 6);
      for (let i = 0; i < limit; i++) {
        const file = files[i];
        if (!file.type.startsWith("image/")) continue;
        const { dataUrl } = await compressImageToDataUrl(file, 720, 0.76);
        nextUrls.push(dataUrl);
      }
      setWorkPiecePhotos((prev) => [...prev, ...nextUrls].slice(0, 6));
    } catch {
      setErrorMsg(t.sellerLogin.validationPhotos);
    } finally {
      setUploadingField(null);
    }
  };

  const handleUnifiedSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!signInEmail.trim().includes("@") || signInPassword.trim().length < 4) {
      setErrorMsg(t.auth.errorEmailPasswordRequired);
      return;
    }

    const res = authenticateUnified(signInEmail, signInPassword);
    if (!res.ok) {
      setErrorMsg(t.auth.errorInvalidCreds);
      return;
    }

    if (res.role === "seller") {
      router.push(safeRedirect ?? "/?tab=studio");
      return;
    }
    router.push(safeRedirect ?? "/");
  };

  const handleBuyerRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!buyerEmail.trim().includes("@") || buyerPassword.trim().length < 4) {
      setErrorMsg(t.auth.errorEmailPasswordRequired);
      return;
    }

    const cleanPhone = normalizeIndianPhone(buyerPhone);
    if (
      !buyerFullName.trim() ||
      cleanPhone.length < 10 ||
      !buyerAddress.trim() ||
      !buyerState.trim()
    ) {
      setErrorMsg(t.buyerLogin.validationRequired);
      return;
    }

    const profile: BuyerProfile = {
      email: buyerEmail.trim().toLowerCase(),
      password: buyerPassword,
      fullName: buyerFullName.trim(),
      phone: cleanPhone,
      address: buyerAddress.trim(),
      state: buyerState.trim(),
      updatedAt: new Date().toISOString(),
    };

    const result = registerBuyerAccount(profile);
    if (!result.ok) {
      setErrorMsg(t.auth.errorEmailExists);
      return;
    }

    router.push(safeRedirect ?? "/");
  };

  const handleSellerRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!sellerEmail.trim().includes("@") || sellerPassword.trim().length < 4) {
      setErrorMsg(t.auth.errorEmailPasswordRequired);
      return;
    }

    const cleanPhone = normalizeIndianPhone(sellerPhone);
    if (
      !sellerFullName.trim() ||
      !storeName.trim() ||
      !workPieceName.trim() ||
      cleanPhone.length < 10 ||
      !sellerUpi.trim()
    ) {
      setErrorMsg(t.sellerLogin.validationRequired);
      return;
    }

    if (!sellerCity.trim() || !sellerState.trim()) {
      setErrorMsg(t.sellerLogin.validationLocation);
      return;
    }

    if (!aadhaarInfo.valid) {
      setErrorMsg(t.sellerLogin.validationAadhaar);
      return;
    }

    if (!shopPhoto || !workplacePhoto || workPiecePhotos.length === 0) {
      setErrorMsg(t.sellerLogin.validationPhotos);
      return;
    }

    const normalizedEmail = sellerEmail.trim().toLowerCase();
    const isUpdatingSameSeller =
      existingSeller &&
      (existingSeller.email ?? "").toLowerCase() === normalizedEmail;
    const formattedLocation = `${sellerCity.trim()}, ${sellerState.trim()}`;

    const sellerRecord: SellerProfile = {
      id: isUpdatingSameSeller ? existingSeller.id : "",
      email: normalizedEmail,
      password: sellerPassword,
      fullName: sellerFullName.trim(),
      storeName: storeName.trim(),
      workPieceName: workPieceName.trim(),
      city: sellerCity.trim(),
      state: sellerState.trim(),
      location: formattedLocation,
      shopPhoto,
      workplacePhoto,
      workPiecePhotos,
      aadhaarMasked: aadhaarInfo.masked,
      aadhaarLast4: aadhaarInfo.last4,
      phone: cleanPhone,
      upiId: sellerUpi.trim(),
      createdAt: isUpdatingSameSeller ? existingSeller.createdAt : "",
    };

    const res = registerSellerAccountAndStore(
      sellerRecord,
      Boolean(isUpdatingSameSeller)
    );
    if (!res.ok) {
      setErrorMsg(t.auth.errorEmailExists);
      return;
    }

    router.push(safeRedirect ?? "/?tab=studio");
  };

  const handleQuickSwitch = (email: string) => {
    setErrorMsg(null);
    const res = switchToSavedSession(email);
    if (!res.ok) return;
    if (res.role === "seller") {
      router.push(safeRedirect ?? "/?tab=studio");
      return;
    }
    router.push(safeRedirect ?? "/profile");
  };

  return (
    <div className="relative min-h-screen text-[#faf7f2]">
      <Handicrafts3DScene compact />
      <Navbar activeTab={activeTab === "register-seller" ? "studio" : "shops"} />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={safeRedirect ?? "/"}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-[#1c1a18]/80 px-4 text-xs font-semibold text-[#faf7f2] hover:border-[#e2c48d]/50"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#f08046]" />
            {t.storefront.backToBuyers}
          </Link>

          {(existingBuyer || existingSeller) && (
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>
                {existingBuyer
                  ? `${t.nav.roleBuyer}: ${existingBuyer.fullName}`
                  : `${t.nav.roleSeller}: ${existingSeller?.storeName}`}
              </span>
            </div>
          )}
        </div>

        <div className="grid gap-7 lg:grid-cols-12 items-start">
          {/* Left 7 Columns: Unified 3-Tab Auth Form */}
          <section className="lg:col-span-7 rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e2c48d]/30 bg-[#141312]/80 px-3.5 py-1 text-xs font-semibold text-[#e2c48d]">
                <KeyRound className="h-3.5 w-3.5 text-[#f08046]" />
                {t.auth.eyebrow}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#faf7f2]">
                {t.auth.title}
              </h1>
              <p className="text-sm text-[#faf7f2]/75">{t.auth.subtitle}</p>
            </div>

            {/* 3 Clear Auth Mode Tabs: Sign In | Register as New Buyer | Register as New Seller */}
            <div
              role="tablist"
              aria-label="Authentication Mode"
              className="grid gap-2 sm:grid-cols-3 rounded-2xl border border-[#e2c48d]/25 bg-[#141312]/90 p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "signin"}
                onClick={() => {
                  setTabOverride("signin");
                  setErrorMsg(null);
                }}
                className={`min-h-[44px] rounded-xl px-3 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === "signin"
                    ? "bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312] shadow-md"
                    : "text-[#faf7f2]/75 hover:text-[#faf7f2]"
                }`}
              >
                <LogIn className="h-3.5 w-3.5 shrink-0" />
                <span>{t.auth.tabSignIn}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "register-buyer"}
                onClick={() => {
                  setTabOverride("register-buyer");
                  setErrorMsg(null);
                }}
                className={`min-h-[44px] rounded-xl px-3 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === "register-buyer"
                    ? "bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312] shadow-md"
                    : "text-[#faf7f2]/75 hover:text-[#faf7f2]"
                }`}
              >
                <UserPlus className="h-3.5 w-3.5 shrink-0" />
                <span>{t.auth.tabRegisterBuyer}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "register-seller"}
                onClick={() => {
                  setTabOverride("register-seller");
                  setErrorMsg(null);
                }}
                className={`min-h-[44px] rounded-xl px-3 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === "register-seller"
                    ? "bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312] shadow-md"
                    : "text-[#faf7f2]/75 hover:text-[#faf7f2]"
                }`}
              >
                <Store className="h-3.5 w-3.5 shrink-0" />
                <span>{t.auth.tabRegisterSeller}</span>
              </button>
            </div>

            {activeTab === "signin" ? (
              <form onSubmit={handleUnifiedSignIn} className="space-y-4">
                <p className="rounded-xl border border-[#e2c48d]/20 bg-[#141312]/70 px-3.5 py-2.5 text-xs text-[#e2c48d]">
                  {t.auth.signInHint}
                </p>

                <div>
                  <label
                    htmlFor="auth-email"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.auth.emailLabel}
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    placeholder={t.auth.emailPlaceholder}
                    className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="auth-password"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <Lock className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.auth.passwordLabel}
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    required
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    placeholder={t.auth.passwordPlaceholder}
                    className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                  />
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
                  className="min-h-[52px] w-full rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-6 text-sm sm:text-base font-bold text-[#141312] shadow-[0_12px_36px_rgba(240,128,70,0.3)] hover:brightness-105 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogIn className="h-4 w-4" />
                  {t.auth.signInBtn}
                </button>
              </form>
            ) : activeTab === "register-buyer" ? (
              <form onSubmit={handleBuyerRegisterSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="buyer-full-name"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <User className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.buyerLogin.fullNameLabel}
                  </label>
                  <input
                    id="buyer-full-name"
                    type="text"
                    required
                    value={buyerFullName}
                    onChange={(e) => setBuyerFullName(e.target.value)}
                    placeholder={t.buyerLogin.fullNamePlaceholder}
                    className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="buyer-email"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.auth.emailLabel}
                    </label>
                    <input
                      id="buyer-email"
                      type="email"
                      required
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder={t.auth.emailPlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="buyer-password"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <Lock className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.auth.passwordLabel}
                    </label>
                    <input
                      id="buyer-password"
                      type="password"
                      required
                      value={buyerPassword}
                      onChange={(e) => setBuyerPassword(e.target.value)}
                      placeholder={t.auth.passwordPlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="buyer-phone"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.buyerLogin.phoneLabel}
                    </label>
                    <input
                      id="buyer-phone"
                      type="tel"
                      required
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      placeholder={t.buyerLogin.phonePlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="buyer-state"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.buyerLogin.stateLabel}
                    </label>
                    <select
                      id="buyer-state"
                      required
                      value={buyerState}
                      onChange={(e) => setBuyerState(e.target.value)}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none cursor-pointer"
                    >
                      <option
                        value=""
                        className="bg-[#1c1a18] text-[#faf7f2]/60"
                      >
                        {t.buyerLogin.statePlaceholder}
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

                <div>
                  <label
                    htmlFor="buyer-address"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.buyerLogin.addressLabel}
                  </label>
                  <textarea
                    id="buyer-address"
                    rows={3}
                    required
                    value={buyerAddress}
                    onChange={(e) => setBuyerAddress(e.target.value)}
                    placeholder={t.buyerLogin.addressPlaceholder}
                    className="w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 py-3 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                  />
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
                  className="min-h-[52px] w-full rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-6 text-sm sm:text-base font-bold text-[#141312] shadow-[0_12px_36px_rgba(240,128,70,0.3)] hover:brightness-105 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  {t.auth.registerBuyerBtn}
                </button>
              </form>
            ) : (
              <form onSubmit={handleSellerRegisterSubmit} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="seller-full-name"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <User className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.sellerLogin.fullNameLabel}
                    </label>
                    <input
                      id="seller-full-name"
                      type="text"
                      required
                      value={sellerFullName}
                      onChange={(e) => setSellerFullName(e.target.value)}
                      placeholder={t.sellerLogin.fullNamePlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="seller-store-name"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <Store className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.sellerLogin.storeNameLabel}
                    </label>
                    <input
                      id="seller-store-name"
                      type="text"
                      required
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      placeholder={t.sellerLogin.storeNamePlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="seller-email"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.auth.emailLabel}
                    </label>
                    <input
                      id="seller-email"
                      type="email"
                      required
                      value={sellerEmail}
                      onChange={(e) => setSellerEmail(e.target.value)}
                      placeholder={t.auth.emailPlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="seller-password"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <Lock className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.auth.passwordLabel}
                    </label>
                    <input
                      id="seller-password"
                      type="password"
                      required
                      value={sellerPassword}
                      onChange={(e) => setSellerPassword(e.target.value)}
                      placeholder={t.auth.passwordPlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="seller-workpiece-name"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                  >
                    <Hammer className="h-3.5 w-3.5 text-[#f08046]" />
                    {t.sellerLogin.workPieceNameLabel}
                  </label>
                  <input
                    id="seller-workpiece-name"
                    type="text"
                    required
                    value={workPieceName}
                    onChange={(e) => setWorkPieceName(e.target.value)}
                    placeholder={t.sellerLogin.workPieceNamePlaceholder}
                    className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                  />
                </div>

                {/* Explicit Required Shop Location: City/Village/Town + State/UT (empty by default) */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="seller-city"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.sellerLogin.cityLabel}
                    </label>
                    <input
                      id="seller-city"
                      type="text"
                      required
                      value={sellerCity}
                      onChange={(e) => setSellerCity(e.target.value)}
                      placeholder={t.sellerLogin.cityPlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="seller-state"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e2c48d]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.sellerLogin.stateLabel}
                    </label>
                    <select
                      id="seller-state"
                      required
                      value={sellerState}
                      onChange={(e) => setSellerState(e.target.value)}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-4 text-sm text-[#faf7f2] focus:border-[#f08046] focus:outline-none cursor-pointer"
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

                {/* 3 Photo Uploads: Shop, Workplace, Work Pieces */}
                <div className="grid gap-3 md:grid-cols-3">
                  <div className="rounded-2xl border border-[#e2c48d]/20 bg-[#141312]/80 p-3 space-y-2">
                    <label
                      htmlFor="seller-shop-photo"
                      className="flex items-center gap-1.5 text-[11px] font-semibold text-[#e2c48d]"
                    >
                      <Store className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.sellerLogin.shopPhotoLabel}
                    </label>
                    {shopPhoto ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15">
                        <Image
                          src={shopPhoto}
                          alt={t.sellerLogin.shopPhotoLabel}
                          fill
                          sizes="180px"
                          className="object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setShopPhoto("")}
                          className="absolute right-1.5 top-1.5 rounded-full bg-[#141312]/85 p-1 text-[#faf7f2] hover:text-[#f08046]"
                          aria-label="Clear shop photo"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="seller-shop-photo"
                        className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#e2c48d]/35 bg-[#1c1a18]/60 p-2 text-center hover:border-[#f08046]"
                      >
                        <Camera className="h-5 w-5 text-[#f08046] mb-1" />
                        <span className="text-[11px] font-semibold text-[#faf7f2]/85">
                          {uploadingField === "shop"
                            ? "..."
                            : t.sellerLogin.uploadTap}
                        </span>
                      </label>
                    )}
                    <input
                      id="seller-shop-photo"
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        void handleSinglePhoto(e.target.files?.[0], "shop")
                      }
                      className="sr-only"
                    />
                  </div>

                  <div className="rounded-2xl border border-[#e2c48d]/20 bg-[#141312]/80 p-3 space-y-2">
                    <label
                      htmlFor="seller-workplace-photo"
                      className="flex items-center gap-1.5 text-[11px] font-semibold text-[#e2c48d]"
                    >
                      <Building2 className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.sellerLogin.workplacePhotoLabel}
                    </label>
                    {workplacePhoto ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15">
                        <Image
                          src={workplacePhoto}
                          alt={t.sellerLogin.workplacePhotoLabel}
                          fill
                          sizes="180px"
                          className="object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setWorkplacePhoto("")}
                          className="absolute right-1.5 top-1.5 rounded-full bg-[#141312]/85 p-1 text-[#faf7f2] hover:text-[#f08046]"
                          aria-label="Clear workplace photo"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="seller-workplace-photo"
                        className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#e2c48d]/35 bg-[#1c1a18]/60 p-2 text-center hover:border-[#f08046]"
                      >
                        <Upload className="h-5 w-5 text-[#f08046] mb-1" />
                        <span className="text-[11px] font-semibold text-[#faf7f2]/85">
                          {uploadingField === "workplace"
                            ? "..."
                            : t.sellerLogin.uploadTap}
                        </span>
                      </label>
                    )}
                    <input
                      id="seller-workplace-photo"
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        void handleSinglePhoto(e.target.files?.[0], "workplace")
                      }
                      className="sr-only"
                    />
                  </div>

                  <div className="rounded-2xl border border-[#e2c48d]/20 bg-[#141312]/80 p-3 space-y-2">
                    <label
                      htmlFor="seller-workpieces-photo"
                      className="flex items-center gap-1.5 text-[11px] font-semibold text-[#e2c48d]"
                    >
                      <ImagePlus className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.sellerLogin.workPiecesPhotoLabel}
                    </label>
                    {workPiecePhotos.length > 0 ? (
                      <div className="space-y-1.5">
                        <div className="grid grid-cols-2 gap-1">
                          {workPiecePhotos.slice(0, 4).map((src, i) => (
                            <div
                              key={`wp-prev-${i}`}
                              className="relative aspect-square overflow-hidden rounded-lg border border-white/15"
                            >
                              <Image
                                src={src}
                                alt={`Work piece ${i + 1}`}
                                fill
                                sizes="90px"
                                className="object-cover"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setWorkPiecePhotos((prev) =>
                                    prev.filter((_, idx) => idx !== i)
                                  )
                                }
                                className="absolute right-0.5 top-0.5 rounded-full bg-[#141312]/85 p-0.5 text-[#faf7f2] hover:text-[#f08046]"
                                aria-label={`Remove work piece photo ${i + 1}`}
                              >
                                <X className="h-2.5 w-2.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                        <label
                          htmlFor="seller-workpieces-photo"
                          className="flex min-h-[28px] cursor-pointer items-center justify-center rounded-lg border border-[#e2c48d]/30 bg-[#1c1a18] text-[10px] font-semibold text-[#e2c48d]"
                        >
                          + {workPiecePhotos.length}{" "}
                          {t.sellerLogin.filesSelectedSuffix}
                        </label>
                      </div>
                    ) : (
                      <label
                        htmlFor="seller-workpieces-photo"
                        className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#e2c48d]/35 bg-[#1c1a18]/60 p-2 text-center hover:border-[#f08046]"
                      >
                        <ImagePlus className="h-5 w-5 text-[#f08046] mb-1" />
                        <span className="text-[11px] font-semibold text-[#faf7f2]/85">
                          {uploadingField === "workpieces"
                            ? "..."
                            : t.sellerLogin.uploadMultiTap}
                        </span>
                      </label>
                    )}
                    <input
                      id="seller-workpieces-photo"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) =>
                        void handleMultiWorkPiecePhotos(e.target.files)
                      }
                      className="sr-only"
                    />
                  </div>
                </div>

                {/* Aadhaar, Phone, UPI */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="seller-aadhaar"
                      className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#e2c48d]"
                    >
                      <span className="flex items-center gap-1">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#f08046]" />
                        {t.sellerLogin.aadhaarLabel}
                      </span>
                      {aadhaarInfo.valid && (
                        <BadgeCheck className="h-4 w-4 text-emerald-400" />
                      )}
                    </label>
                    <input
                      id="seller-aadhaar"
                      type="text"
                      inputMode="numeric"
                      required
                      value={aadhaarInfo.formatted}
                      onChange={(e) => setAadhaarRaw(e.target.value)}
                      placeholder={t.sellerLogin.aadhaarPlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-3 font-mono text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
                    <p className="mt-1 text-[10px] text-[#faf7f2]/55">
                      {aadhaarInfo.digits.length >= 4
                        ? `${t.sliders.aadhaarVerifiedBadge}: ${aadhaarInfo.masked}`
                        : t.sellerLogin.aadhaarHint}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="seller-phone"
                      className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-[#e2c48d]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.sellerLogin.phoneLabel}
                    </label>
                    <input
                      id="seller-phone"
                      type="tel"
                      required
                      value={sellerPhone}
                      onChange={(e) => setSellerPhone(e.target.value)}
                      placeholder={t.sellerLogin.phonePlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-3 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="seller-upi"
                      className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-[#e2c48d]"
                    >
                      <CreditCard className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.sellerLogin.upiLabel}
                    </label>
                    <input
                      id="seller-upi"
                      type="text"
                      required
                      value={sellerUpi}
                      onChange={(e) => setSellerUpi(e.target.value)}
                      placeholder={t.sellerLogin.upiPlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/85 px-3 font-mono text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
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
                  className="min-h-[52px] w-full rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-6 text-sm sm:text-base font-bold text-[#141312] shadow-[0_12px_36px_rgba(240,128,70,0.3)] hover:brightness-105 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="h-5 w-5" />
                  {t.auth.registerSellerBtn}
                </button>
              </form>
            )}
          </section>

          {/* Right 5 Columns: Dynamic Quick Account Switch */}
          <aside
            data-testid="quick-account-switch"
            className="lg:col-span-5 rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 sm:p-6 backdrop-blur-xl shadow-2xl space-y-5"
          >
            <div className="space-y-1 border-b border-white/10 pb-3.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f08046]">
                <ArrowRightLeft className="h-3.5 w-3.5" />
                {t.auth.quickSwitchTitle}
              </div>
              <p className="text-xs text-[#faf7f2]/70">
                {t.auth.quickSwitchSubtitle}
              </p>
            </div>

            {savedSessions.length === 0 ? (
              <div
                data-testid="quick-switch-empty"
                className="rounded-2xl border border-dashed border-[#e2c48d]/30 bg-[#141312]/70 p-6 text-center space-y-3"
              >
                <UserPlus className="mx-auto h-7 w-7 text-[#e2c48d]/70" />
                <p className="text-xs leading-relaxed text-[#faf7f2]/75">
                  {t.auth.quickSwitchEmpty}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
                {savedSessions.map((acc) => {
                  const isActive =
                    (acc.role === "buyer" &&
                      existingBuyer?.email.toLowerCase() ===
                        acc.email.toLowerCase()) ||
                    (acc.role === "seller" &&
                      existingSeller?.email.toLowerCase() ===
                        acc.email.toLowerCase());

                  return (
                    <div
                      key={acc.email}
                      data-testid={`saved-account-${acc.email}`}
                      className={`rounded-2xl border p-3.5 transition-all space-y-2.5 ${
                        isActive
                          ? "border-[#f08046]/65 bg-[#f08046]/10"
                          : "border-white/12 bg-[#141312]/90"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="truncate text-xs font-bold text-[#faf7f2]">
                              {acc.name}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                acc.role === "seller"
                                  ? "bg-[#f08046]/20 border border-[#f08046]/40 text-[#f08046]"
                                  : "bg-[#e2c48d]/20 border border-[#e2c48d]/40 text-[#e2c48d]"
                              }`}
                            >
                              {acc.role === "seller" ? (
                                <Store className="h-2.5 w-2.5" />
                              ) : (
                                <ShoppingBag className="h-2.5 w-2.5" />
                              )}
                              {acc.role === "seller"
                                ? t.nav.roleSeller
                                : t.nav.roleBuyer}
                            </span>
                            {isActive && (
                              <span className="rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                                {t.nav.activeBadge}
                              </span>
                            )}
                          </div>

                          {acc.role === "seller" && acc.storeName && (
                            <p className="truncate text-[11px] font-semibold text-[#e2c48d]">
                              {acc.storeName}
                            </p>
                          )}

                          <p className="truncate font-mono text-[11px] text-[#faf7f2]/70">
                            {acc.email}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeSavedSession(acc.email)}
                          aria-label={`${t.auth.quickSwitchRemoveAria}: ${acc.email}`}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[#faf7f2]/55 hover:border-red-400/50 hover:text-red-300 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleQuickSwitch(acc.email)}
                        className="min-h-[36px] w-full rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-3 text-xs font-bold text-[#141312] hover:brightness-105 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <ArrowRightLeft className="h-3.5 w-3.5" />
                        {t.auth.quickSwitchBtn}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
