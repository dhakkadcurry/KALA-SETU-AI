"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Camera,
  IndianRupee,
  Mic,
  Share2,
  Sparkles,
  Store,
} from "lucide-react";
import Handicrafts3DScene from "./Handicrafts3DScene";
import ArtisanPrototypeStudio from "./ArtisanPrototypeStudio";
import ShopsMarketplace from "./ShopsMarketplace";
import Navbar from "./Navbar";
import { useLanguage } from "@/context/LanguageContext";
import { SAMPLE_SHOPS, SEEDED_SHOP_STORES } from "@/data/sample_shops";
import {
  useCustomSellerStores,
  useRemovedStoreIds,
  useStoreItemOverrides,
} from "@/lib/authStore";
import {
  notifyPublishedShopsChanged,
  usePublishedShops,
} from "@/lib/storefront";
import { AppTab, ShopListing } from "@/lib/types";

const STEP_ICONS = [
  { icon: Camera, secondaryIcon: Mic },
  { icon: Sparkles, secondaryIcon: IndianRupee },
  { icon: Share2, secondaryIcon: Store },
];

export default function LandingPageClient() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const searchTab: AppTab =
    searchParams.get("tab") === "studio" ? "studio" : "shops";
  const [tabOverride, setTabOverride] = useState<AppTab | null>(null);
  const activeTab: AppTab = tabOverride ?? searchTab;
  const [justPublishedId, setJustPublishedId] = useState<string | null>(null);
  const customStores = useCustomSellerStores();
  const removedStoreIds = useRemovedStoreIds();
  const itemOverrides = useStoreItemOverrides();
  const publishedShops = usePublishedShops();

  const removedIdsSet = useMemo(
    () => new Set(removedStoreIds),
    [removedStoreIds]
  );

  const activeSeededStores = useMemo(
    () => SEEDED_SHOP_STORES.filter((st) => !removedIdsSet.has(st.id)),
    [removedIdsSet]
  );

  const activeCustomStores = useMemo(
    () => customStores.filter((cs) => !removedIdsSet.has(cs.id)),
    [customStores, removedIdsSet]
  );

  const allShops = useMemo(() => {
    const activePublished = publishedShops.filter(
      (s) =>
        !removedIdsSet.has(s.id) &&
        (!s.sellerId || !removedIdsSet.has(s.sellerId)) &&
        !itemOverrides[s.id]?.removed
    );
    const publishedIds = new Set(activePublished.map((s) => s.id));
    const seeded = SAMPLE_SHOPS.filter(
      (s) =>
        !publishedIds.has(s.id) &&
        !removedIdsSet.has(s.id) &&
        (!s.sellerId || !removedIdsSet.has(s.sellerId)) &&
        !itemOverrides[s.id]?.removed
    );
    return [...activePublished, ...seeded];
  }, [publishedShops, removedIdsSet, itemOverrides]);

  const liveShopsCount = activeSeededStores.length + activeCustomStores.length;

  const switchTab = (tab: AppTab, scrollToTop = false) => {
    setTabOverride(tab);
    if (typeof window !== "undefined") {
      window.history.replaceState(
        null,
        "",
        tab === "studio" ? "/?tab=studio" : "/"
      );
      if (scrollToTop) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  const handlePublishedToShops = (shop: ShopListing) => {
    setJustPublishedId(shop.id);
    notifyPublishedShopsChanged();
  };

  const handleSellerRemoved = () => {
    setJustPublishedId(null);
    setTabOverride("shops");
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen text-[#faf7f2]">
      {/* Fixed 3D Indian Handicrafts Scroll-Driven Background (drops to CSS gradient in Low-Data mode) */}
      <Handicrafts3DScene />

      {/* Persistent Glassmorphic Sticky Top Navigation with Unified Auth & Seller Demo Group */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => switchTab(tab, true)}
        shopsCount={liveShopsCount}
      />

      {/* Smooth Tab Views over Continuous 3D Handicrafts Scene */}
      <AnimatePresence mode="wait">
        {activeTab === "studio" ? (
          <motion.div
            key="tab-studio"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
          >
            {/* Calm 3-Step Guided Artisan Studio Front & Center */}
            <ArtisanPrototypeStudio
              onPublishedToShops={handlePublishedToShops}
              onGoToShops={() => switchTab("shops", true)}
              onSellerRemoved={handleSellerRemoved}
            />

            {/* Scroll-Triggered 3-Step Story */}
            <section
              id="how-it-works"
              className="relative mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 lg:pb-20"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                className="mx-auto max-w-2xl text-center space-y-3 mb-10"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-[#e2c48d]">
                  {t.story.eyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#faf7f2]">
                  {t.story.headlineStart}{" "}
                  <span className="text-[#e2c48d]">
                    {t.story.headlineHighlight}
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#faf7f2]/75">
                  {t.story.subtitle}
                </p>
              </motion.div>

              <div className="grid gap-6 md:grid-cols-3">
                {t.story.cards.map((item, idx) => {
                  const Icon = STEP_ICONS[idx].icon;
                  const SecondaryIcon = STEP_ICONS[idx].secondaryIcon;
                  return (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, y: 32 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.55, delay: idx * 0.14 }}
                      className="group relative flex flex-col justify-between rounded-3xl border border-[#e2c48d]/20 bg-[#1c1a18]/80 p-6 sm:p-7 backdrop-blur-md shadow-xl transition-all hover:border-[#f08046]/45"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full border border-[#f08046]/35 bg-[#f08046]/15 px-3 py-1 text-xs font-bold text-[#f08046]">
                            {item.step}
                          </span>
                          <div className="flex items-center gap-1.5 text-[#e2c48d]">
                            <Icon className="h-5 w-5" />
                            <SecondaryIcon className="h-4 w-4 opacity-75" />
                          </div>
                        </div>

                        <h3 className="font-display text-2xl font-semibold text-[#faf7f2]">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#faf7f2]/75">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="text-xs font-semibold text-[#e2c48d]">
                          {item.badge}
                        </span>
                        <ArrowRight className="h-4 w-4 text-[#f08046] transition-transform group-hover:translate-x-1" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="tab-shops"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
          >
            <ShopsMarketplace
              shops={allShops}
              customStores={activeCustomStores}
              justPublishedId={justPublishedId}
              onSwitchToStudio={() => switchTab("studio", true)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-[#e2c48d]/15 bg-[#141312]/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {t.footer.clusters.map((cluster) => (
              <span
                key={cluster}
                className="rounded-full border border-[#e2c48d]/20 bg-[#1c1a18]/80 px-3 py-1 text-[11px] text-[#e2c48d]/85"
              >
                {cluster}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#faf7f2]/60">
            <div className="flex items-center gap-3">
              <Image
                src="/logo/kalasetu-mark.png"
                alt="KalaSetu Logo"
                width={32}
                height={32}
                className="rounded-full object-cover ring-1 ring-[#e2c48d]/40 shrink-0"
              />
              <p>
                <strong className="text-[#faf7f2]">{t.footer.creditTitle}</strong>{" "}
                · {t.footer.creditDesc}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/store/art-pokhran-diya-set"
                className="hover:text-[#e2c48d]"
              >
                {t.footer.diyaLink}
              </Link>
              <Link
                href="/store/art-pochampally-saree"
                className="hover:text-[#e2c48d]"
              >
                {t.footer.sareeLink}
              </Link>
              <Link
                href="/store/art-barmer-potli"
                className="hover:text-[#e2c48d]"
              >
                {t.footer.potliLink}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
