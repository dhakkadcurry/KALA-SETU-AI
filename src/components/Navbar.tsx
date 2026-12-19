"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRightLeft,
  ChevronDown,
  Cpu,
  Globe2,
  LogIn,
  LogOut,
  Moon,
  Package,
  ShoppingBag,
  Store,
  Sun,
  UserCheck,
  UserPlus,
  Wand2,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  logoutActiveUser,
  removeSavedSession,
  switchToSavedSession,
  useBuyerProfile,
  useSavedSessions,
  useSellerProfile,
} from "@/lib/authStore";
import { useLowDataMode, useThemeMode } from "@/lib/preferences";
import {
  AppTab,
  SUPPORTED_LANGUAGES,
  SupportedLanguage,
} from "@/lib/types";

interface NavbarProps {
  activeTab?: AppTab;
  onSelectTab?: (tab: AppTab) => void;
  shopsCount?: number;
}

export default function Navbar({
  activeTab,
  onSelectTab,
  shopsCount,
}: NavbarProps) {
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  const [lowDataMode, setLowDataMode] = useLowDataMode();
  const [themeMode, setThemeMode] = useThemeMode();
  const buyer = useBuyerProfile();
  const seller = useSellerProfile();
  const savedSessions = useSavedSessions();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const displayName = buyer
    ? buyer.fullName
    : seller
    ? seller.storeName
    : "";
  const activeEmail = (buyer?.email ?? seller?.email ?? "").toLowerCase();
  const roleBadge = buyer ? t.nav.roleBuyer : t.nav.roleSeller;

  const handleNavbarQuickSwitch = (email: string) => {
    const res = switchToSavedSession(email);
    setMenuOpen(false);
    if (!res.ok) return;
    if (res.role === "seller") {
      if (onSelectTab) {
        onSelectTab("studio");
        router.push("/?tab=studio");
      } else {
        router.push("/?tab=studio");
      }
      return;
    }
    router.push("/profile");
  };

  const lowDataTooltip = lowDataMode
    ? t.nav.lowDataTooltipOn
    : t.nav.lowDataTooltipOff;

  const renderAccountDropdown = (compactSellerInsidePill = false) => (
    <div ref={menuContainerRef} className="relative">
      <button
        type="button"
        data-testid="navbar-account-button"
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        onClick={() => setMenuOpen((prev) => !prev)}
        className={`min-h-[34px] whitespace-nowrap rounded-full px-2.5 text-xs font-semibold text-[#faf7f2] hover:border-[#f08046] flex items-center gap-1.5 cursor-pointer ${
          compactSellerInsidePill
            ? "border border-[#e2c48d]/30 bg-[#141312]/90"
            : "min-h-[38px] border border-[#e2c48d]/45 bg-[#1c1a18]/95 sm:px-3"
        }`}
      >
        {buyer ? (
          <UserCheck className="h-3.5 w-3.5 text-[#f08046] shrink-0" />
        ) : (
          <Store className="h-3.5 w-3.5 text-[#f08046] shrink-0" />
        )}
        <span
          className={
            compactSellerInsidePill
              ? "max-w-[96px] xl:max-w-[116px] truncate"
              : "max-w-[92px] xl:max-w-[125px] truncate"
          }
        >
          {displayName}
        </span>
        {!compactSellerInsidePill && (
          <span className="hidden xl:inline-block rounded-full bg-[#f08046]/20 border border-[#f08046]/40 px-2 py-0.5 text-[10px] font-bold text-[#e2c48d]">
            {roleBadge}
          </span>
        )}
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#e2c48d] transition-transform ${
            menuOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {menuOpen && (
        <div
          role="menu"
          data-testid="navbar-account-menu"
          className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl border border-[#e2c48d]/30 bg-[#1c1a18]/95 p-2.5 backdrop-blur-xl shadow-2xl space-y-1.5 z-50"
        >
          <div className="px-2.5 py-2 border-b border-white/10">
            <p className="truncate text-xs font-bold text-[#faf7f2]">
              {displayName}
            </p>
            <p className="truncate text-[11px] text-[#e2c48d]">
              {buyer ? buyer.email : seller?.email}
            </p>
          </div>

          {buyer && (
            <Link
              href="/profile"
              role="menuitem"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-[#faf7f2] hover:bg-[#f08046]/15 hover:text-[#e2c48d]"
            >
              <Package className="h-4 w-4 text-[#f08046]" />
              {t.nav.myProfile}
            </Link>
          )}

          {seller && (
            <>
              <Link
                href="/seller/store"
                role="menuitem"
                data-testid="navbar-dropdown-your-store"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-[#faf7f2] hover:bg-[#f08046]/15 hover:text-[#e2c48d]"
              >
                <Store className="h-4 w-4 text-[#f08046]" />
                {t.nav.yourStore}
              </Link>
              <Link
                href="/?tab=studio"
                role="menuitem"
                onClick={(e) => {
                  setMenuOpen(false);
                  if (onSelectTab) {
                    e.preventDefault();
                    onSelectTab("studio");
                  }
                }}
                className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-[#faf7f2] hover:bg-[#f08046]/15 hover:text-[#e2c48d]"
              >
                <Wand2 className="h-4 w-4 text-[#f08046]" />
                {t.nav.openStudio}
              </Link>
              <Link
                href="/login?tab=register-seller"
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-[#faf7f2]/85 hover:bg-white/10"
              >
                <Store className="h-4 w-4 text-[#e2c48d]" />
                {t.nav.editProfile}
              </Link>
            </>
          )}

          {/* Dynamic Quick Account Switch Inside Navbar Dropdown */}
          <div
            data-testid="navbar-quick-switch"
            className="border-t border-white/10 pt-2 space-y-1.5"
          >
            <p className="px-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#e2c48d]">
              <ArrowRightLeft className="h-3 w-3 text-[#f08046]" />
              {t.auth.quickSwitchTitle}
            </p>

            {savedSessions.length === 0 ? (
              <p className="px-2.5 py-1.5 text-[11px] text-[#faf7f2]/65">
                {t.auth.quickSwitchEmpty}
              </p>
            ) : (
              <div className="max-h-60 space-y-1 overflow-y-auto pr-0.5">
                {savedSessions.map((acc) => {
                  const isCurrent = acc.email.toLowerCase() === activeEmail;
                  return (
                    <div
                      key={acc.email}
                      data-testid={`navbar-switch-${acc.email}`}
                      className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 ${
                        isCurrent
                          ? "border-[#f08046]/45 bg-[#f08046]/10"
                          : "border-white/10 bg-[#141312]/80"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1">
                          <span className="truncate text-[11px] font-bold text-[#faf7f2]">
                            {acc.storeName || acc.name}
                          </span>
                          <span
                            className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-bold ${
                              acc.role === "seller"
                                ? "bg-[#f08046]/20 text-[#f08046]"
                                : "bg-[#e2c48d]/20 text-[#e2c48d]"
                            }`}
                          >
                            {acc.role === "seller"
                              ? t.nav.roleSeller
                              : t.nav.roleBuyer}
                          </span>
                        </div>
                        <p className="truncate font-mono text-[10px] text-[#faf7f2]/60">
                          {acc.email}
                        </p>
                      </div>

                      {isCurrent ? (
                        <span className="rounded-md bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
                          {t.nav.activeBadge}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleNavbarQuickSwitch(acc.email)}
                          className="shrink-0 rounded-lg bg-[#f08046] px-2 py-1 text-[10px] font-bold text-[#141312] hover:brightness-105 cursor-pointer"
                        >
                          {t.auth.quickSwitchBtn}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => removeSavedSession(acc.email)}
                        aria-label={`${t.auth.quickSwitchRemoveAria}: ${acc.email}`}
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#faf7f2]/45 hover:bg-white/10 hover:text-red-300 cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="border-t border-white/10 pt-1.5 space-y-1">
            <Link
              href="/login"
              role="menuitem"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-[#e2c48d] hover:bg-white/10"
            >
              <UserPlus className="h-3.5 w-3.5 text-[#f08046]" />
              {t.nav.addAccountBtn}
            </Link>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                logoutActiveUser();
              }}
              className="w-full flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/15 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              {t.nav.logout}
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2c48d]/15 bg-[#141312]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1360px] flex-wrap lg:flex-nowrap items-center justify-between gap-2 px-3 py-2 sm:px-5">
        {/* Left: KalaSetu AI Brand + Primary Buyer Navigation (Explore Shops) */}
        <div className="flex items-center gap-2.5 shrink-0 whitespace-nowrap">
          <Link
            href="/"
            onClick={() => onSelectTab?.("shops")}
            className="flex items-center gap-2 text-left group shrink-0 whitespace-nowrap"
          >
            <Image
              src="/logo/kalasetu-mark.png"
              alt="KalaSetu AI Emblem"
              width={34}
              height={34}
              priority
              className="rounded-full object-cover ring-1 ring-[#e2c48d]/50 shadow-md transition-transform group-hover:scale-105"
            />
            <div className="flex items-center">
              <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#faf7f2]">
                {t.nav.brandMain}{" "}
                <span className="text-[#f08046]">{t.nav.brandAi}</span>
              </span>
              <span className="hidden 2xl:inline-block ml-2 rounded-full border border-[#e2c48d]/25 px-2 py-0.5 text-[10px] font-medium text-[#e2c48d]">
                {t.nav.eventBadge}
              </span>
            </div>
          </Link>

          <div
            role={onSelectTab ? "tablist" : "navigation"}
            aria-label="KalaSetu Buyer Navigation"
            className="hidden sm:inline-flex items-center"
          >
            {onSelectTab ? (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "shops"}
                onClick={() => onSelectTab("shops")}
                className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-bold transition-all flex items-center justify-center gap-1.5 border ${
                  activeTab === "shops"
                    ? "border-[#f08046]/60 bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312] shadow-sm"
                    : "border-[#e2c48d]/25 bg-[#1c1a18]/90 text-[#faf7f2]/80 hover:text-[#faf7f2]"
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                {t.nav.tabShops}
                {typeof shopsCount === "number" && (
                  <span
                    className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                      activeTab === "shops"
                        ? "bg-[#141312]/20 text-[#141312]"
                        : "bg-[#f08046]/20 text-[#f08046]"
                    }`}
                  >
                    {shopsCount}
                  </span>
                )}
              </button>
            ) : (
              <Link
                href="/"
                className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-bold border flex items-center justify-center gap-1.5 ${
                  activeTab === "shops"
                    ? "border-[#f08046]/60 bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312]"
                    : "border-[#e2c48d]/25 bg-[#1c1a18]/90 text-[#faf7f2]/85 hover:text-[#faf7f2]"
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                {t.nav.tabShops}
              </Link>
            )}
          </div>
        </div>

        {/* Right: Clearly Grouped Seller Demo Pill + Auth (Buyer/Guest) + Low-Data + Theme + Language */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2 shrink-0 whitespace-nowrap">
          {/* Seller Demo Grouped Container */}
          <div
            data-testid="navbar-seller-demo-group"
            className="inline-flex items-center gap-1 rounded-full border border-[#f08046]/35 bg-[#1c1a18]/95 px-1.5 py-0.5 shadow-inner"
          >
            <span className="hidden xl:inline-flex items-center rounded-full bg-[#f08046]/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#f08046]">
              {t.nav.sellerDemoLabel}
            </span>

            {onSelectTab ? (
              <div role="tablist" aria-label={t.nav.sellerDemoLabel}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "studio"}
                  onClick={() => onSelectTab("studio")}
                  className={`min-h-[34px] rounded-full px-2.5 sm:px-3 py-1 text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    activeTab === "studio"
                      ? "bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312] shadow-sm"
                      : "text-[#faf7f2]/80 hover:text-[#faf7f2]"
                  }`}
                >
                  <Wand2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.nav.tabStudio}</span>
                </button>
              </div>
            ) : (
              <Link
                href="/studio"
                className={`min-h-[34px] rounded-full px-2.5 sm:px-3 py-1 text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === "studio"
                    ? "bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312] shadow-sm"
                    : "text-[#faf7f2]/85 hover:text-[#faf7f2]"
                }`}
              >
                <Wand2 className="h-3.5 w-3.5 shrink-0" />
                <span>{t.nav.tabStudio}</span>
              </Link>
            )}

            {seller && (
              <>
                <Link
                  href="/seller/store"
                  data-testid="navbar-your-store-link"
                  className="min-h-[34px] whitespace-nowrap rounded-full bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-2.5 text-xs font-bold text-[#141312] shadow-sm hover:brightness-105 transition-all flex items-center gap-1"
                >
                  <Store className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.nav.yourStore}</span>
                </Link>
                {renderAccountDropdown(true)}
              </>
            )}
          </div>

          {/* Mobile Buyer Explore Shops shortcut */}
          <div className="sm:hidden">
            {onSelectTab ? (
              <button
                type="button"
                onClick={() => onSelectTab("shops")}
                className={`min-h-[36px] rounded-full px-2.5 text-xs font-bold border flex items-center gap-1 ${
                  activeTab === "shops"
                    ? "border-[#f08046] bg-[#f08046]/20 text-[#f08046]"
                    : "border-white/15 bg-[#1c1a18] text-[#faf7f2]/80"
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>{shopsCount ?? ""}</span>
              </button>
            ) : (
              <Link
                href="/"
                className="min-h-[36px] rounded-full px-2.5 text-xs font-bold border border-white/15 bg-[#1c1a18] text-[#faf7f2]/80 flex items-center"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          {/* Buyer Account Dropdown or Guest Login CTA */}
          {buyer ? (
            renderAccountDropdown(false)
          ) : !seller ? (
            <Link
              href="/login"
              data-testid="navbar-login-btn"
              className="min-h-[36px] rounded-full bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-3.5 text-xs font-bold text-[#141312] shadow-md hover:brightness-105 transition-all flex items-center gap-1.5"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>{t.nav.login}</span>
            </Link>
          ) : null}

          {/* Low-Data / 3D Toggle with Tradeoff Tooltip */}
          <button
            type="button"
            data-testid="low-data-toggle"
            aria-pressed={lowDataMode}
            title={lowDataTooltip}
            aria-label={lowDataTooltip}
            onClick={() => setLowDataMode(!lowDataMode)}
            className={`min-h-[36px] whitespace-nowrap rounded-full border px-2.5 text-xs font-semibold transition-all inline-flex items-center gap-1.5 ${
              lowDataMode
                ? "border-[#f08046]/60 bg-[#f08046]/20 text-[#f08046]"
                : "border-white/15 bg-[#1c1a18]/90 text-[#faf7f2]/80 hover:border-[#e2c48d]/40"
            }`}
          >
            {lowDataMode && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#f08046] animate-pulse" />
            )}
            <Cpu className="h-3.5 w-3.5" />
            <span>{lowDataMode ? t.nav.modeLowData : t.nav.mode3dOn}</span>
          </button>

          {/* Outdoor High-Contrast Light / Dark Mode Toggle */}
          <button
            type="button"
            data-testid="theme-toggle"
            aria-label={
              themeMode === "light"
                ? t.yourStore.themeDarkAria
                : t.yourStore.themeLightAria
            }
            title={
              themeMode === "light"
                ? t.yourStore.themeDarkAria
                : t.yourStore.themeLightAria
            }
            onClick={() =>
              setThemeMode(themeMode === "light" ? "dark" : "light")
            }
            className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border border-[#e2c48d]/30 bg-[#1c1a18]/90 text-[#e2c48d] hover:border-[#f08046] cursor-pointer"
          >
            {themeMode === "light" ? (
              <Moon className="h-4 w-4 text-[#f08046]" />
            ) : (
              <Sun className="h-4 w-4 text-[#e2c48d]" />
            )}
          </button>

          {/* Persistent 6-Language Selector */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c48d]/30 bg-[#1c1a18]/90 px-2.5 min-h-[36px]">
            <Globe2 className="h-3.5 w-3.5 text-[#f08046] shrink-0" />
            <label htmlFor="navbar-language-select" className="sr-only">
              {t.nav.languageLabel}
            </label>
            <select
              id="navbar-language-select"
              value={language}
              onChange={(e) =>
                setLanguage(e.target.value as SupportedLanguage)
              }
              className="max-w-[122px] bg-transparent text-xs font-semibold text-[#e2c48d] focus:outline-none cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option
                  key={lang.code}
                  value={lang.code}
                  className="bg-[#1c1a18] text-[#faf7f2]"
                >
                  {lang.nativeLabel} ({lang.label})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}
