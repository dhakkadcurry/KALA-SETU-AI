"use client";

import { useSyncExternalStore } from "react";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import {
  GeneratedListing,
  SellerProfile,
  ShopListing,
  StoreItemOverride,
  StoreOverride,
} from "./types";
import { getPreseededStorefronts } from "./samplePresets";
import { SAMPLE_SHOPS, SEEDED_SHOP_STORES } from "@/data/sample_shops";
import { inferShopCategory } from "./pricing";

const LOCAL_STORAGE_KEY = "kalasetu_storefronts_v1";
const PUBLISHED_SHOPS_KEY = "kalasetu_published_shops_v1";
const REMOVED_STORES_STORAGE_KEY = "kalasetu_removed_stores_v1";
const STORE_OVERRIDES_STORAGE_KEY = "kalasetu_store_overrides_v1";
const ITEM_OVERRIDES_STORAGE_KEY = "kalasetu_item_overrides_v1";

const EMPTY_PUBLISHED_SHOPS: ShopListing[] = [];
const publishedShopListeners = new Set<() => void>();
let cachedPublishedRaw: string | null = null;
let cachedPublishedArr: ShopListing[] = EMPTY_PUBLISHED_SHOPS;

function readRemovedStoreIdsSet(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(REMOVED_STORES_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as unknown[];
    return new Set(
      Array.isArray(parsed)
        ? parsed.filter((x): x is string => typeof x === "string" && x.length > 0)
        : []
    );
  } catch {
    return new Set();
  }
}

export function notifyPublishedShopsChanged(): void {
  publishedShopListeners.forEach((fn) => fn());
}

function isLegacyDuplicateListing(s: ShopListing): boolean {
  const title = (s.productTitle ?? s.translations?.en?.title ?? "").trim().toLowerCase();
  const artisan = (s.artisanName ?? "").trim().toLowerCase();
  return (
    title === "handcrafted terracotta diya set (set of 12)" &&
    artisan.includes("kamla devi")
  );
}

function getPublishedShopsSnapshot(): ShopListing[] {
  if (typeof window === "undefined") return EMPTY_PUBLISHED_SHOPS;
  try {
    const raw = window.localStorage.getItem(PUBLISHED_SHOPS_KEY);
    if (!raw) return EMPTY_PUBLISHED_SHOPS;
    if (raw === cachedPublishedRaw) return cachedPublishedArr;
    const parsed = JSON.parse(raw) as ShopListing[];
    cachedPublishedRaw = raw;
    cachedPublishedArr = Array.isArray(parsed)
      ? parsed.filter(
          (s) =>
            s &&
            typeof s.id === "string" &&
            typeof s.pricing?.recommendedFloor === "number" &&
            Boolean(s.translations?.en) &&
            !isLegacyDuplicateListing(s)
        )
      : EMPTY_PUBLISHED_SHOPS;
    return cachedPublishedArr;
  } catch {
    return EMPTY_PUBLISHED_SHOPS;
  }
}

export function usePublishedShops(): ShopListing[] {
  return useSyncExternalStore(
    (cb) => {
      publishedShopListeners.add(cb);
      const onStorage = (e: StorageEvent) => {
        if (e.key === PUBLISHED_SHOPS_KEY) cb();
      };
      if (typeof window !== "undefined") {
        window.addEventListener("storage", onStorage);
      }
      return () => {
        publishedShopListeners.delete(cb);
        if (typeof window !== "undefined") {
          window.removeEventListener("storage", onStorage);
        }
      };
    },
    getPublishedShopsSnapshot,
    () => EMPTY_PUBLISHED_SHOPS
  );
}

export function removePublishedItemsForSeller(
  sellerId: string,
  storeName?: string
): void {
  if (typeof window === "undefined") return;
  try {
    const published = readPublishedShops();
    const filteredPublished = published.filter((item) => {
      if (item.sellerId === sellerId || item.id === sellerId) return false;
      if (storeName && item.artisanName === storeName) return false;
      return true;
    });
    const serializedPub = JSON.stringify(filteredPublished);
    window.localStorage.setItem(PUBLISHED_SHOPS_KEY, serializedPub);
    cachedPublishedRaw = serializedPub;
    cachedPublishedArr = filteredPublished;
    notifyPublishedShopsChanged();
  } catch {
    // Ignore storage error
  }

  try {
    const localMap = readLocalStorefronts();
    let changed = false;
    for (const [key, item] of Object.entries(localMap)) {
      if (
        item.sellerId === sellerId ||
        item.id === sellerId ||
        (storeName && item.artisanName === storeName)
      ) {
        delete localMap[key];
        changed = true;
      }
    }
    if (changed) {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localMap));
    }
  } catch {
    // Ignore storage error
  }
}

export function syncSellerMetadataInPublishedShops(
  sellerId: string,
  patch: {
    storeName?: string;
    phone?: string;
    upiId?: string;
    location?: string;
    shopPhoto?: string;
    workplacePhoto?: string;
  }
): void {
  if (typeof window === "undefined") return;
  const applyMeta = <T extends GeneratedListing>(item: T): T => {
    if (item.sellerId !== sellerId && item.id !== sellerId) return item;
    const shopItem = item as unknown as Partial<ShopListing>;
    const nextLocalizedMeta = shopItem.localizedMeta
      ? (Object.fromEntries(
          Object.entries(shopItem.localizedMeta).map(([lang, meta]) => [
            lang,
            {
              ...meta,
              artisanName: patch.storeName || meta.artisanName,
              stateLocation: patch.location || meta.stateLocation,
            },
          ])
        ) as ShopListing["localizedMeta"])
      : shopItem.localizedMeta;

    return {
      ...item,
      artisanName: patch.storeName || item.artisanName,
      artisanPhone: patch.phone || item.artisanPhone,
      artisanUpiId: patch.upiId ?? item.artisanUpiId,
      cluster: patch.location || item.cluster,
      ...(typeof shopItem.stateLocation === "string"
        ? { stateLocation: patch.location || shopItem.stateLocation }
        : {}),
      ...(patch.workplacePhoto !== undefined && shopItem.workplacePhoto !== undefined
        ? { workplacePhoto: patch.workplacePhoto || shopItem.workplacePhoto }
        : {}),
      ...(nextLocalizedMeta ? { localizedMeta: nextLocalizedMeta } : {}),
    } as T;
  };

  try {
    const published = readPublishedShops();
    let changed = false;
    const updated = published.map((item) => {
      if (item.sellerId === sellerId || item.id === sellerId) {
        changed = true;
        return applyMeta(item);
      }
      return item;
    });
    if (changed) {
      const serialized = JSON.stringify(updated);
      window.localStorage.setItem(PUBLISHED_SHOPS_KEY, serialized);
      cachedPublishedRaw = serialized;
      cachedPublishedArr = updated;
      notifyPublishedShopsChanged();
    }
  } catch {
    // Ignore storage errors
  }

  try {
    const localMap = readLocalStorefronts();
    let changed = false;
    for (const [key, item] of Object.entries(localMap)) {
      if (item.sellerId === sellerId || item.id === sellerId) {
        localMap[key] = applyMeta(item);
        changed = true;
      }
    }
    if (changed) {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localMap));
    }
  } catch {
    // Ignore storage errors
  }
}

export function syncItemPatchInPublishedShops(
  itemId: string,
  patch: { customPrice?: number; outOfStock?: boolean; removed?: boolean }
): void {
  if (typeof window === "undefined") return;
  try {
    const published = readPublishedShops();
    let changed = false;
    let updated: ShopListing[];
    if (patch.removed) {
      updated = published.filter((item) => {
        if (item.id === itemId) {
          changed = true;
          return false;
        }
        return true;
      });
    } else {
      updated = published.map((item) => {
        if (item.id !== itemId) return item;
        changed = true;
        return {
          ...item,
          ...(typeof patch.customPrice === "number"
            ? {
                customAskingPrice: patch.customPrice,
                pricing: { ...item.pricing, recommendedFloor: patch.customPrice },
              }
            : {}),
          ...(typeof patch.outOfStock === "boolean"
            ? { outOfStock: patch.outOfStock }
            : {}),
        };
      });
    }
    if (changed) {
      const serialized = JSON.stringify(updated);
      window.localStorage.setItem(PUBLISHED_SHOPS_KEY, serialized);
      cachedPublishedRaw = serialized;
      cachedPublishedArr = updated;
      notifyPublishedShopsChanged();
    }
  } catch {
    // Ignore storage errors
  }

  try {
    const localMap = readLocalStorefronts();
    const existing = localMap[itemId];
    if (existing) {
      if (patch.removed) {
        delete localMap[itemId];
      } else {
        localMap[itemId] = {
          ...existing,
          ...(typeof patch.customPrice === "number"
            ? {
                customAskingPrice: patch.customPrice,
                pricing: {
                  ...existing.pricing,
                  recommendedFloor: patch.customPrice,
                },
              }
            : {}),
          ...(typeof patch.outOfStock === "boolean"
            ? { outOfStock: patch.outOfStock }
            : {}),
        };
      }
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localMap));
    }
  } catch {
    // Ignore storage errors
  }
}

function getSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  try {
    return createClient(url, anonKey);
  } catch {
    return null;
  }
}

async function uploadPhotoIfDataUrl(
  supabase: SupabaseClient,
  id: string,
  variant: string,
  urlOrDataUrl: string
): Promise<string> {
  if (!urlOrDataUrl.startsWith("data:")) return urlOrDataUrl;
  try {
    const blob = await (await fetch(urlOrDataUrl)).blob();
    const ext = blob.type.includes("png") ? "png" : "jpg";
    const filePath = `${id}/${variant}.${ext}`;
    const { error } = await supabase.storage
      .from("craft-photos")
      .upload(filePath, blob, { upsert: true, contentType: blob.type });
    if (error) return urlOrDataUrl;
    const { data } = supabase.storage.from("craft-photos").getPublicUrl(filePath);
    return data.publicUrl || urlOrDataUrl;
  } catch {
    return urlOrDataUrl;
  }
}

export function readLocalStorefronts(): Record<string, GeneratedListing> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, GeneratedListing>;
  } catch {
    return {};
  }
}

export function saveLocalStorefront(listing: GeneratedListing): void {
  if (typeof window === "undefined") return;
  try {
    const existing = readLocalStorefronts();
    existing[listing.id] = listing;
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Keep only the latest storefront in localStorage if browser quota (~5MB) fills up;
    // full catalog stays safely stored in .kalasetu-data/storefronts.json on the server.
    try {
      const compact: Record<string, GeneratedListing> = {
        [listing.id]: listing,
      };
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore quota exceeded
    }
  }
}

export function readPublishedShops(): ShopListing[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(PUBLISHED_SHOPS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ShopListing[];
    return Array.isArray(parsed)
      ? parsed.filter(
          (s) =>
            s &&
            typeof s.id === "string" &&
            typeof s.pricing?.recommendedFloor === "number" &&
            Boolean(s.translations?.en) &&
            !isLegacyDuplicateListing(s)
        )
      : [];
  } catch {
    return [];
  }
}

export function sellerProfileToShopListing(seller: SellerProfile): ShopListing {
  const shopCategory = inferShopCategory(seller.workPieceName, seller.storeName);
  const coverPhoto =
    seller.workPiecePhotos[0] ||
    seller.shopPhoto ||
    seller.workplacePhoto ||
    "/samples/terracotta-diya.jpg";
  const exactLocation =
    seller.location?.trim() ||
    [seller.city?.trim(), seller.state?.trim()].filter(Boolean).join(", ");
  const story = `${seller.workPieceName} handcrafted by ${seller.fullName} at ${seller.storeName}${
    exactLocation ? ` (${exactLocation})` : ""
  }. Every piece is created directly at our verified artisan workshop and dispatched straight to buyers.`;

  return {
    id: seller.id,
    sellerId: seller.id,
    createdAt: seller.createdAt,
    mode: "demo-grounded",
    selectedLanguage: "en",
    productTitle: seller.workPieceName,
    category: shopCategory,
    cluster: exactLocation || seller.storeName,
    materialsDetected: ["Handcrafted Artisan Work", "Direct Workshop"],
    estimatedLaborHours: 8,
    localPriceMentioned: 850,
    craftStory: story,
    seoTags: [seller.workPieceName, seller.storeName, "Handmade India"],
    translations: {
      en: { title: seller.workPieceName, description: story },
      hi: {
        title: seller.workPieceName,
        description: `${seller.fullName} (${seller.storeName}${
          exactLocation ? `, ${exactLocation}` : ""
        }) द्वारा निर्मित हस्तशिल्प ${seller.workPieceName}। सीधे कारीगर कार्यशाला से।`,
      },
      regional: {
        language: "Hindi",
        code: "hi",
        title: seller.workPieceName,
        description: story,
      },
      byLanguage: {
        en: { title: seller.workPieceName, description: story },
        hi: {
          title: seller.workPieceName,
          description: `${seller.fullName} (${seller.storeName}${
            exactLocation ? `, ${exactLocation}` : ""
          }) द्वारा निर्मित हस्तशिल्प ${seller.workPieceName}। सीधे कारीगर कार्यशाला से।`,
        },
        bn: {
          title: seller.workPieceName,
          description: `${seller.storeName}${
            exactLocation ? ` (${exactLocation})` : ""
          }-এর কারিগর ${seller.fullName} কর্তৃক হাতে তৈরি ${seller.workPieceName}।`,
        },
        mr: {
          title: seller.workPieceName,
          description: `${seller.storeName}${
            exactLocation ? ` (${exactLocation})` : ""
          } येथील कारागीर ${seller.fullName} यांनी हाताने बनवलेले ${seller.workPieceName}.`,
        },
        ta: {
          title: seller.workPieceName,
          description: `${seller.storeName}${
            exactLocation ? ` (${exactLocation})` : ""
          } கலைஞர் ${seller.fullName} அவர்களால் கையால் செய்யப்பட்ட ${seller.workPieceName}.`,
        },
        gu: {
          title: seller.workPieceName,
          description: `${seller.storeName}${
            exactLocation ? ` (${exactLocation})` : ""
          } ના કારીગર ${seller.fullName} દ્વારા હાથે બનાવેલી ${seller.workPieceName}. સીધી કારીગર કાર્યશાળામાંથી.`,
        },
      },
    },
    pricing: {
      materialCost: 300,
      fairHourlyRate: 120,
      fairLaborValue: 960,
      localFairPrice: 850,
      recommendedFloor: 1260,
      urbanBenchmark: 2200,
      upliftPercent: 48,
      seasonalPeak: "Festive & Gifting Season",
      seasonalDemandTip: "Handcrafted direct from verified artisan workshop.",
      seasonalDemandTipByLanguage: {
        en: "Handcrafted direct from verified artisan workshop.",
        hi: "सत्यापित ग्रामीण कार्यशाला से सीधे हाथ से निर्मित।",
        bn: "যাচাইকৃত গ্রামীণ কর্মশালা থেকে সরাসরি হাতে তৈরি।",
        mr: "प्रमाणित ग्रामीण कार्यशाळेतून थेट हाताने निर्मित.",
        ta: "சரிபார்க்கப்பட்ட கிராமப்புற பட்டறையிலிருந்து நேரடியாகக் கையால் செய்யப்பட்டது.",
        gu: "ચકાસાયેલ ગ્રામીણ કાર્યશાળામાંથી સીધી હાથે બનાવેલી કૃતિ.",
      },
    },
    voiceSummaryScript: story,
    artisanName: seller.storeName,
    artisanPhone: seller.phone,
    artisanUpiId: seller.upiId,
    photos: {
      rawDataUrl: seller.shopPhoto || coverPhoto,
      whiteCatalogDataUrl: coverPhoto,
      warmStudioDataUrl: coverPhoto,
      enhancementMode: "studio-fallback",
    },
    workplacePhoto: seller.workplacePhoto,
    workPiecePhotos: seller.workPiecePhotos,
    shopCategory,
    categories: [shopCategory],
    stateLocation: exactLocation,
    verifiedFairTrade: true,
    isNew: true,
    localizedMeta: {
      en: {
        title: seller.workPieceName,
        description: story,
        artisanName: seller.storeName,
        stateLocation: exactLocation,
        seasonalTip: "Handcrafted direct from verified artisan workshop.",
        aiReview: `Verified direct craft from ${seller.storeName}${
          exactLocation ? ` in ${exactLocation}` : ""
        }. Fair pricing covers authentic handwork and direct dispatch.`,
      },
      hi: {
        title: seller.workPieceName,
        description: `${seller.fullName} (${seller.storeName}${
          exactLocation ? `, ${exactLocation}` : ""
        }) द्वारा निर्मित हस्तशिल्प ${seller.workPieceName}। सीधे कारीगर कार्यशाला से।`,
        artisanName: seller.storeName,
        stateLocation: exactLocation,
        seasonalTip: "सत्यापित ग्रामीण कार्यशाला से सीधे हाथ से निर्मित।",
        aiReview: `${seller.storeName}${
          exactLocation ? ` (${exactLocation})` : ""
        } की सत्यापित हस्तकला। उचित मूल्य में कारीगरी और सीधी डिलीवरी शामिल है।`,
      },
      bn: {
        title: seller.workPieceName,
        description: `${seller.storeName}${
          exactLocation ? ` (${exactLocation})` : ""
        }-এর কারিগর ${seller.fullName} কর্তৃক হাতে তৈরি ${seller.workPieceName}।`,
        artisanName: seller.storeName,
        stateLocation: exactLocation,
        seasonalTip: "যাচাইকৃত গ্রামীণ কর্মশালা থেকে সরাসরি হাতে তৈরি।",
        aiReview: `${seller.storeName}${
          exactLocation ? ` (${exactLocation})` : ""
        }-এর যাচাইকৃত হস্তশিল্প। ন্যায্য মূল্যে খাঁটি কারুকার্য নিশ্চিত।`,
      },
      mr: {
        title: seller.workPieceName,
        description: `${seller.storeName}${
          exactLocation ? ` (${exactLocation})` : ""
        } येथील कारागीर ${seller.fullName} यांनी हाताने बनवलेले ${seller.workPieceName}.`,
        artisanName: seller.storeName,
        stateLocation: exactLocation,
        seasonalTip: "प्रमाणित ग्रामीण कार्यशाळेतून थेट हाताने निर्मित.",
        aiReview: `${seller.storeName}${
          exactLocation ? ` (${exactLocation})` : ""
        } मधील प्रमाणित हस्तकला. योग्य किमतीत अस्सल कारागिरीची हमी.`,
      },
      ta: {
        title: seller.workPieceName,
        description: `${seller.storeName}${
          exactLocation ? ` (${exactLocation})` : ""
        } கலைஞர் ${seller.fullName} அவர்களால் கையால் செய்யப்பட்ட ${seller.workPieceName}.`,
        artisanName: seller.storeName,
        stateLocation: exactLocation,
        seasonalTip:
          "சரிபார்க்கப்பட்ட கிராமப்புற பட்டறையிலிருந்து நேரடியாகக் கையால் செய்யப்பட்டது.",
        aiReview: `${seller.storeName}${
          exactLocation ? ` (${exactLocation})` : ""
        } வழங்கும் சரிபார்க்கப்பட்ட கைவினைப் பொருள். நியாய விலை உறுதி.`,
      },
      gu: {
        title: seller.workPieceName,
        description: `${seller.storeName}${
          exactLocation ? ` (${exactLocation})` : ""
        } ના કારીગર ${seller.fullName} દ્વારા હાથે બનાવેલી ${seller.workPieceName}. સીધી કારીગર કાર્યશાળામાંથી.`,
        artisanName: seller.storeName,
        stateLocation: exactLocation,
        seasonalTip: "ચકાસાયેલ ગ્રામીણ કાર્યશાળામાંથી સીધી હાથે બનાવેલી કૃતિ.",
        aiReview: `${seller.storeName}${
          exactLocation ? ` (${exactLocation})` : ""
        } ની ચકાસાયેલ હસ્તકલા. યોગ્ય કિંમતમાં અસલ કારીગરી અને સીધી રવાનગી સામેલ છે.`,
      },
    },
  };
}

export function toShopListing(
  listing: GeneratedListing,
  isNew = true
): ShopListing {
  const shopCategory = inferShopCategory(listing.category, listing.productTitle);
  return {
    ...listing,
    shopCategory,
    categories: [shopCategory],
    stateLocation: listing.cluster,
    verifiedFairTrade: true,
    isNew,
    publishedAt: Date.now(),
  };
}

export async function publishToKalaSetuShops(
  listing: GeneratedListing
): Promise<ShopListing> {
  const persisted = await persistStorefront(listing);
  const shopItem = toShopListing(persisted.listing, true);

  if (typeof window !== "undefined") {
    try {
      const existing = readPublishedShops().filter((s) => s.id !== shopItem.id);
      const updated = [shopItem, ...existing].slice(0, 12);
      const serialized = JSON.stringify(updated);
      window.localStorage.setItem(PUBLISHED_SHOPS_KEY, serialized);
      cachedPublishedRaw = serialized;
      cachedPublishedArr = updated;
      notifyPublishedShopsChanged();
    } catch {
      // Retry keeping lightweight thumbnails if base64 exceeds localStorage quota
      try {
        const leanShop: ShopListing = {
          ...shopItem,
          photos: shopItem.photos
            ? {
                ...shopItem.photos,
                rawDataUrl: shopItem.photos.warmStudioDataUrl,
                whiteCatalogDataUrl: shopItem.photos.warmStudioDataUrl,
              }
            : undefined,
        };
        const existing = readPublishedShops()
          .filter((s) => s.id !== leanShop.id)
          .slice(0, 5);
        const leanList = [leanShop, ...existing];
        const serialized = JSON.stringify(leanList);
        window.localStorage.setItem(PUBLISHED_SHOPS_KEY, serialized);
        cachedPublishedRaw = serialized;
        cachedPublishedArr = leanList;
        notifyPublishedShopsChanged();
      } catch {
        // Ignore storage write errors
      }
    }
  }

  return shopItem;
}

export async function persistStorefront(
  listing: GeneratedListing
): Promise<{ savedTo: "supabase" | "server+local"; listing: GeneratedListing }> {
  let enrichedListing = listing;
  const supabase = getSupabaseClient();

  if (supabase && listing.photos) {
    const [rawUrl, whiteUrl, warmUrl] = await Promise.all([
      uploadPhotoIfDataUrl(supabase, listing.id, "raw", listing.photos.rawDataUrl),
      uploadPhotoIfDataUrl(
        supabase,
        listing.id,
        "white",
        listing.photos.whiteCatalogDataUrl
      ),
      uploadPhotoIfDataUrl(
        supabase,
        listing.id,
        "warm",
        listing.photos.warmStudioDataUrl
      ),
    ]);
    enrichedListing = {
      ...listing,
      photos: {
        ...listing.photos,
        rawDataUrl: rawUrl,
        whiteCatalogDataUrl: whiteUrl,
        warmStudioDataUrl: warmUrl,
      },
    };
  }

  saveLocalStorefront(enrichedListing);

  try {
    await fetch("/api/storefronts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enrichedListing),
    });
  } catch {
    // Non-fatal; localStorage copy remains available
  }

  if (supabase) {
    try {
      await supabase.from("storefronts").upsert({
        id: enrichedListing.id,
        payload: enrichedListing,
        created_at: enrichedListing.createdAt,
      });
      return { savedTo: "supabase", listing: enrichedListing };
    } catch {
      return { savedTo: "server+local", listing: enrichedListing };
    }
  }

  return { savedTo: "server+local", listing: enrichedListing };
}

export async function loadStorefront(
  id: string
): Promise<GeneratedListing | null> {
  const removedIds = readRemovedStoreIdsSet();
  if (removedIds.has(id)) {
    return null;
  }

  let itemOverrides: Record<string, StoreItemOverride> = {};
  let storeOverrides: Record<string, StoreOverride> = {};
  if (typeof window !== "undefined") {
    try {
      const rawItems = window.localStorage.getItem(ITEM_OVERRIDES_STORAGE_KEY);
      if (rawItems) {
        itemOverrides = JSON.parse(rawItems) as Record<string, StoreItemOverride>;
      }
      const rawStores = window.localStorage.getItem(STORE_OVERRIDES_STORAGE_KEY);
      if (rawStores) {
        storeOverrides = JSON.parse(rawStores) as Record<string, StoreOverride>;
      }
    } catch {
      // Ignore override read errors
    }
  }

  if (itemOverrides[id]?.removed) {
    return null;
  }

  const applyOverrides = (candidate: GeneratedListing): GeneratedListing => {
    const itemPatch = itemOverrides[candidate.id];
    const storeKey = candidate.sellerId || candidate.id;
    const storePatch = storeOverrides[storeKey];
    const shopCandidate = candidate as ShopListing;
    const nextLocalizedMeta =
      storePatch && shopCandidate.localizedMeta
        ? (Object.fromEntries(
            Object.entries(shopCandidate.localizedMeta).map(([lang, meta]) => [
              lang,
              {
                ...meta,
                artisanName: storePatch.storeName || meta.artisanName,
                stateLocation: storePatch.location || meta.stateLocation,
              },
            ])
          ) as ShopListing["localizedMeta"])
        : shopCandidate.localizedMeta;

    return {
      ...candidate,
      ...(storePatch
        ? {
            artisanName: storePatch.storeName || candidate.artisanName,
            artisanPhone: storePatch.phone || candidate.artisanPhone,
            artisanUpiId: storePatch.upiId ?? candidate.artisanUpiId,
            cluster: storePatch.location || candidate.cluster,
            ...(typeof shopCandidate.stateLocation === "string"
              ? { stateLocation: storePatch.location || shopCandidate.stateLocation }
              : {}),
            ...(nextLocalizedMeta ? { localizedMeta: nextLocalizedMeta } : {}),
          }
        : {}),
      ...(typeof itemPatch?.customPrice === "number"
        ? {
            customAskingPrice: itemPatch.customPrice,
            pricing: {
              ...candidate.pricing,
              recommendedFloor: itemPatch.customPrice,
            },
          }
        : {}),
      ...(typeof itemPatch?.outOfStock === "boolean"
        ? { outOfStock: itemPatch.outOfStock }
        : {}),
    };
  };

  const isListingRemoved = (candidate: GeneratedListing | null | undefined) => {
    if (!candidate) return true;
    if (removedIds.has(candidate.id)) return true;
    if (itemOverrides[candidate.id]?.removed) return true;
    if (candidate.sellerId && removedIds.has(candidate.sellerId)) return true;
    return false;
  };

  const localMap = readLocalStorefronts();
  if (localMap[id] && !isListingRemoved(localMap[id])) {
    return applyOverrides(localMap[id]);
  }

  const publishedLocal = readPublishedShops().find((s) => s.id === id);
  if (publishedLocal && !isListingRemoved(publishedLocal)) {
    return applyOverrides(publishedLocal);
  }

  if (typeof window !== "undefined") {
    try {
      const rawCustom = window.localStorage.getItem("kalasetu_custom_stores_v1");
      if (rawCustom) {
        const parsedCustom = JSON.parse(rawCustom) as SellerProfile[];
        const matchedSeller = Array.isArray(parsedCustom)
          ? parsedCustom.find((s) => s.id === id && !removedIds.has(s.id))
          : undefined;
        if (matchedSeller) {
          return applyOverrides(sellerProfileToShopListing(matchedSeller));
        }
      }
    } catch {
      // Ignore storage error
    }
  }

  const seededShop =
    SAMPLE_SHOPS.find((s) => s.id === id) ??
    SEEDED_SHOP_STORES.find((st) => st.id === id)?.artworks[0];
  if (seededShop && !isListingRemoved(seededShop)) {
    return applyOverrides(seededShop);
  }

  const preseeded = getPreseededStorefronts().find((s) => s.id === id);
  if (preseeded && !isListingRemoved(preseeded)) {
    return applyOverrides(preseeded);
  }

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data } = await supabase
        .from("storefronts")
        .select("payload")
        .eq("id", id)
        .single();
      const remote = data?.payload as GeneratedListing | undefined;
      if (remote && !isListingRemoved(remote)) {
        return applyOverrides(remote);
      }
    } catch {
      // Fallback to server API
    }
  }

  try {
    const res = await fetch(`/api/storefronts?id=${encodeURIComponent(id)}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = (await res.json()) as { listing?: GeneratedListing };
      if (json.listing && !isListingRemoved(json.listing)) {
        return applyOverrides(json.listing);
      }
    }
  } catch {
    // Storefront not found
  }

  return null;
}
