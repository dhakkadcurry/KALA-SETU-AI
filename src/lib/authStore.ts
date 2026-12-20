"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  ADDITIONAL_SELLER_SAMPLE_ORDERS,
  DEMO_BUYER_ACCOUNTS,
  DEMO_SELLER_PROFILES,
} from "@/data/demo_accounts";
import { SEEDED_SHOP_STORES } from "@/data/sample_shops";
import {
  removePublishedItemsForSeller,
  syncItemPatchInPublishedShops,
  syncSellerMetadataInPublishedShops,
} from "./storefront";
import {
  BuyerProfile,
  OrderRecord,
  OrderTrackingStep,
  SavedAccountSession,
  SellerProfile,
  ShopListing,
  StoreItemOverride,
  StoreOverride,
} from "./types";

const BUYER_STORAGE_KEY = "kalasetu_buyer_profile_v1";
const REGISTERED_ACCOUNTS_KEY = "kalasetu_registered_accounts";
const LEGACY_REGISTERED_BUYERS_KEY = "kalasetu_registered_buyers_v1";
const SELLER_STORAGE_KEY = "kalasetu_seller_profile_v1";
const LEGACY_REGISTERED_SELLERS_KEY = "kalasetu_registered_sellers_v1";
const CUSTOM_STORES_STORAGE_KEY = "kalasetu_custom_stores_v1";
const REMOVED_STORES_STORAGE_KEY = "kalasetu_removed_stores_v1";
const STORE_OVERRIDES_STORAGE_KEY = "kalasetu_store_overrides_v1";
const ITEM_OVERRIDES_STORAGE_KEY = "kalasetu_item_overrides_v1";
const ORDERS_STORAGE_KEY = "kalasetu_orders_v1";
const ORDERS_SEED_MIGRATION_V2_KEY = "kalasetu_orders_seed_v2";
const SAVED_SESSIONS_KEY = "kalasetu_saved_sessions";
const FLASH_TOAST_STORAGE_KEY = "kalasetu_flash_toast_v1";

export interface FlashToastState {
  id: number;
  message: string;
  expiresAt?: number;
}

const buyerListeners = new Set<() => void>();
const sellerListeners = new Set<() => void>();
const storesListeners = new Set<() => void>();
const removedStoresListeners = new Set<() => void>();
const storeOverridesListeners = new Set<() => void>();
const itemOverridesListeners = new Set<() => void>();
const ordersListeners = new Set<() => void>();
const savedSessionsListeners = new Set<() => void>();
const toastListeners = new Set<() => void>();

const EMPTY_STORES: SellerProfile[] = [];
const EMPTY_REMOVED_IDS: string[] = [];
const EMPTY_STORE_OVERRIDES: Record<string, StoreOverride> = {};
const EMPTY_ITEM_OVERRIDES: Record<string, StoreItemOverride> = {};
const EMPTY_ORDERS: OrderRecord[] = [];
const EMPTY_SAVED_SESSIONS: SavedAccountSession[] = [];
const SEEDED_SAMPLE_ORDERS: OrderRecord[] = [
  ...DEMO_BUYER_ACCOUNTS.flatMap((b) => b.sampleOrders),
  ...ADDITIONAL_SELLER_SAMPLE_ORDERS,
];

let cachedBuyerRaw: string | null = null;
let cachedBuyerObj: BuyerProfile | null = null;

let cachedSellerRaw: string | null = null;
let cachedSellerObj: SellerProfile | null = null;

let cachedStoresRaw: string | null = null;
let cachedStoresArr: SellerProfile[] = EMPTY_STORES;

let cachedRemovedRaw: string | null = null;
let cachedRemovedArr: string[] = EMPTY_REMOVED_IDS;

let cachedStoreOverridesRaw: string | null = null;
let cachedStoreOverridesObj: Record<string, StoreOverride> = EMPTY_STORE_OVERRIDES;

let cachedItemOverridesRaw: string | null = null;
let cachedItemOverridesObj: Record<string, StoreItemOverride> = EMPTY_ITEM_OVERRIDES;

let cachedOrdersRaw: string | null = null;
let cachedOrdersArr: OrderRecord[] = EMPTY_ORDERS;

let cachedSavedSessionsRaw: string | null = null;
let cachedSavedSessionsArr: SavedAccountSession[] = EMPTY_SAVED_SESSIONS;

let currentFlashToast: FlashToastState | null = null;
let flashToastTimer: ReturnType<typeof setTimeout> | null = null;

const processedOrderKeys = new Set<string>();

function subscribeKey(
  key: string,
  listenerSet: Set<() => void>,
  cb: () => void
) {
  listenerSet.add(cb);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === key) cb();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listenerSet.delete(cb);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function normEmail(email?: string | null): string {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

interface UnifiedRegisteredAccounts {
  buyers: Record<string, BuyerProfile>;
  sellers: Record<string, SellerProfile>;
}

function readUnifiedAccountsFromStorage(): UnifiedRegisteredAccounts {
  const result: UnifiedRegisteredAccounts = { buyers: {}, sellers: {} };
  if (typeof window === "undefined") return result;

  try {
    const unifiedRaw = window.localStorage.getItem(REGISTERED_ACCOUNTS_KEY);
    if (unifiedRaw) {
      const parsed = JSON.parse(unifiedRaw) as Partial<UnifiedRegisteredAccounts>;
      if (parsed?.buyers && typeof parsed.buyers === "object") {
        for (const [k, val] of Object.entries(parsed.buyers)) {
          if (val && typeof val.email === "string" && val.email.trim()) {
            const email = normEmail(val.email || k);
            result.buyers[email] = {
              ...val,
              email,
              password: typeof val.password === "string" ? val.password : "",
              fullName: typeof val.fullName === "string" ? val.fullName : "",
              phone: typeof val.phone === "string" ? val.phone : "",
              address: typeof val.address === "string" ? val.address : "",
              state: typeof val.state === "string" ? val.state : "",
            };
          }
        }
      }
      if (parsed?.sellers && typeof parsed.sellers === "object") {
        for (const [k, val] of Object.entries(parsed.sellers)) {
          if (val && typeof val.storeName === "string" && val.storeName.trim()) {
            const email = normEmail(
              typeof val.email === "string" && val.email ? val.email : k
            );
            if (!email) continue;
            result.sellers[email] = {
              ...val,
              id: val.id || `store-${email}`,
              email,
              password: typeof val.password === "string" ? val.password : "",
              workPiecePhotos: Array.isArray(val.workPiecePhotos)
                ? val.workPiecePhotos
                : [],
            };
          }
        }
      }
    }

    // Merge legacy keys seamlessly if present
    const legacyBuyersRaw = window.localStorage.getItem(
      LEGACY_REGISTERED_BUYERS_KEY
    );
    if (legacyBuyersRaw) {
      const parsed = JSON.parse(legacyBuyersRaw) as Record<string, BuyerProfile>;
      if (parsed && typeof parsed === "object") {
        for (const [k, val] of Object.entries(parsed)) {
          if (val && typeof val.email === "string" && val.email.trim()) {
            const email = normEmail(val.email || k);
            if (!result.buyers[email]) {
              result.buyers[email] = { ...val, email };
            }
          }
        }
      }
    }

    const legacySellersRaw = window.localStorage.getItem(
      LEGACY_REGISTERED_SELLERS_KEY
    );
    if (legacySellersRaw) {
      const parsed = JSON.parse(
        legacySellersRaw
      ) as Record<string, SellerProfile>;
      if (parsed && typeof parsed === "object") {
        for (const [k, val] of Object.entries(parsed)) {
          if (val && typeof val.storeName === "string" && val.storeName.trim()) {
            const email = normEmail(
              typeof val.email === "string" && val.email ? val.email : k
            );
            if (email && !result.sellers[email]) {
              result.sellers[email] = {
                ...val,
                id: val.id || `store-${email}`,
                email,
                workPiecePhotos: Array.isArray(val.workPiecePhotos)
                  ? val.workPiecePhotos
                  : [],
              };
            }
          }
        }
      }
    }
  } catch {
    // Ignore storage read errors
  }

  return result;
}

function buildInitialUnifiedSeed(): UnifiedRegisteredAccounts {
  const buyers: Record<string, BuyerProfile> = {};
  for (const b of DEMO_BUYER_ACCOUNTS) {
    const email = normEmail(b.email);
    buyers[email] = {
      email,
      password: b.password,
      fullName: b.fullName,
      phone: b.phone,
      address: b.address,
      state: b.state,
      updatedAt: "2026-12-01T10:00:00.000Z",
    };
  }
  const sellers: Record<string, SellerProfile> = {};
  for (const s of DEMO_SELLER_PROFILES) {
    const email = normEmail(s.email);
    sellers[email] = { ...s, email };
  }
  return { buyers, sellers };
}

function buildInitialSavedSessions(): SavedAccountSession[] {
  const buyerSessions: SavedAccountSession[] = DEMO_BUYER_ACCOUNTS.map(
    (b) => ({
      role: "buyer",
      email: normEmail(b.email),
      name: b.fullName,
      savedAt: "2026-12-01T10:00:00.000Z",
    })
  );
  const sellerSessions: SavedAccountSession[] = DEMO_SELLER_PROFILES.map(
    (s) => ({
      role: "seller",
      email: normEmail(s.email),
      name: s.fullName,
      storeName: s.storeName,
      sellerId: s.id,
      savedAt: "2026-12-01T10:00:00.000Z",
    })
  );
  return [...sellerSessions, ...buyerSessions];
}

export function ensureInitialSeedInStorage(notify = true): void {
  if (typeof window === "undefined") return;
  try {
    const initialized =
      window.localStorage.getItem(REGISTERED_ACCOUNTS_KEY) !== null;
    if (!initialized) {
      const unifiedSeed = buildInitialUnifiedSeed();
      window.localStorage.setItem(
        REGISTERED_ACCOUNTS_KEY,
        JSON.stringify(unifiedSeed)
      );

      if (window.localStorage.getItem(SAVED_SESSIONS_KEY) === null) {
        const initialSessions = buildInitialSavedSessions();
        const serialized = JSON.stringify(initialSessions);
        window.localStorage.setItem(SAVED_SESSIONS_KEY, serialized);
        cachedSavedSessionsRaw = serialized;
        cachedSavedSessionsArr = initialSessions;
        if (notify) {
          savedSessionsListeners.forEach((fn) => fn());
        }
      }
    }

    const existingOrdersRaw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (existingOrdersRaw === null) {
      const initialOrders = normalizeOrdersList(SEEDED_SAMPLE_ORDERS);
      const serializedOrders = JSON.stringify(initialOrders);
      window.localStorage.setItem(ORDERS_STORAGE_KEY, serializedOrders);
      window.localStorage.setItem(ORDERS_SEED_MIGRATION_V2_KEY, "1");
      cachedOrdersRaw = serializedOrders;
      cachedOrdersArr = initialOrders;
      if (notify) {
        ordersListeners.forEach((fn) => fn());
      }
    } else if (
      window.localStorage.getItem(ORDERS_SEED_MIGRATION_V2_KEY) === null
    ) {
      const removed = new Set(getRemovedStoresSnapshot());
      const parsed = JSON.parse(existingOrdersRaw) as OrderRecord[];
      const currentList = Array.isArray(parsed) ? parsed : [];
      const existingOrderIds = new Set(currentList.map((o) => o.orderId));
      const missingOrders = SEEDED_SAMPLE_ORDERS.filter(
        (ord) =>
          !existingOrderIds.has(ord.orderId) &&
          (!ord.sellerId || !removed.has(ord.sellerId))
      );
      window.localStorage.setItem(ORDERS_SEED_MIGRATION_V2_KEY, "1");
      if (missingOrders.length > 0) {
        const merged = normalizeOrdersList([...missingOrders, ...currentList]);
        const serializedMerged = JSON.stringify(merged);
        window.localStorage.setItem(ORDERS_STORAGE_KEY, serializedMerged);
        cachedOrdersRaw = serializedMerged;
        cachedOrdersArr = merged;
        if (notify) {
          ordersListeners.forEach((fn) => fn());
        }
      }
    }
  } catch {
    // Ignore storage quota errors during initial seed
  }
}

function getRegisteredBuyersMap(): Record<string, BuyerProfile> {
  ensureInitialSeedInStorage(false);
  return readUnifiedAccountsFromStorage().buyers;
}

function persistRegisteredBuyer(buyer: BuyerProfile): void {
  if (typeof window === "undefined") return;
  ensureInitialSeedInStorage(false);
  try {
    const unified = readUnifiedAccountsFromStorage();
    unified.buyers[normEmail(buyer.email)] = buyer;
    window.localStorage.setItem(
      REGISTERED_ACCOUNTS_KEY,
      JSON.stringify(unified)
    );
  } catch {
    // Ignore quota errors
  }
}

function getRegisteredSellersMap(): Record<string, SellerProfile> {
  ensureInitialSeedInStorage(false);
  return readUnifiedAccountsFromStorage().sellers;
}

function persistRegisteredSeller(seller: SellerProfile): void {
  if (typeof window === "undefined") return;
  ensureInitialSeedInStorage(false);
  try {
    const unified = readUnifiedAccountsFromStorage();
    unified.sellers[normEmail(seller.email)] = seller;
    window.localStorage.setItem(
      REGISTERED_ACCOUNTS_KEY,
      JSON.stringify(unified)
    );
  } catch {
    try {
      const leanSeller: SellerProfile = {
        ...seller,
        workPiecePhotos: seller.workPiecePhotos.slice(0, 1),
      };
      const unified = readUnifiedAccountsFromStorage();
      unified.sellers[normEmail(leanSeller.email)] = leanSeller;
      window.localStorage.setItem(
        REGISTERED_ACCOUNTS_KEY,
        JSON.stringify(unified)
      );
    } catch {
      // Ignore quota errors
    }
  }
}

// --- FLASH TOAST STORE ---
function scheduleFlashToastClear(delayMs: number): void {
  if (flashToastTimer) {
    clearTimeout(flashToastTimer);
  }
  flashToastTimer = setTimeout(() => {
    clearFlashToast();
  }, Math.max(500, delayMs));
}

function getFlashToastSnapshot(): FlashToastState | null {
  if (currentFlashToast) {
    if (
      typeof currentFlashToast.expiresAt === "number" &&
      Date.now() > currentFlashToast.expiresAt
    ) {
      currentFlashToast = null;
    } else {
      return currentFlashToast;
    }
  }
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(FLASH_TOAST_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FlashToastState;
    if (
      parsed &&
      typeof parsed.message === "string" &&
      typeof parsed.expiresAt === "number" &&
      Date.now() < parsed.expiresAt
    ) {
      currentFlashToast = parsed;
      return currentFlashToast;
    }
    window.sessionStorage.removeItem(FLASH_TOAST_STORAGE_KEY);
  } catch {
    // Ignore sessionStorage read error
  }
  return null;
}

export function clearFlashToast(): void {
  if (flashToastTimer) {
    clearTimeout(flashToastTimer);
    flashToastTimer = null;
  }
  currentFlashToast = null;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.removeItem(FLASH_TOAST_STORAGE_KEY);
    } catch {
      // Ignore sessionStorage error
    }
  }
  toastListeners.forEach((fn) => fn());
}

export function pushFlashToast(message: string): void {
  if (typeof window === "undefined") return;
  const now = Date.now();
  const durationMs = 12000;
  currentFlashToast = {
    id: now,
    message,
    expiresAt: now + durationMs,
  };
  try {
    window.sessionStorage.setItem(
      FLASH_TOAST_STORAGE_KEY,
      JSON.stringify(currentFlashToast)
    );
  } catch {
    // Ignore sessionStorage write error
  }
  toastListeners.forEach((fn) => fn());
  scheduleFlashToastClear(durationMs);
}

export function useFlashToast(): FlashToastState | null {
  return useSyncExternalStore(
    (cb) => {
      toastListeners.add(cb);
      return () => toastListeners.delete(cb);
    },
    getFlashToastSnapshot,
    () => null
  );
}

// --- REMOVED STORES TRACKING (FOR IMMEDIATE LIVE CATALOG/SLIDER REMOVAL) ---
function getRemovedStoresSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_REMOVED_IDS;
  try {
    const raw = window.localStorage.getItem(REMOVED_STORES_STORAGE_KEY);
    if (!raw) return EMPTY_REMOVED_IDS;
    if (raw === cachedRemovedRaw) return cachedRemovedArr;
    const parsed = JSON.parse(raw) as unknown[];
    cachedRemovedRaw = raw;
    cachedRemovedArr = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string" && x.length > 0)
      : EMPTY_REMOVED_IDS;
    return cachedRemovedArr;
  } catch {
    return EMPTY_REMOVED_IDS;
  }
}

export function useRemovedStoreIds(): string[] {
  return useSyncExternalStore(
    (cb) => subscribeKey(REMOVED_STORES_STORAGE_KEY, removedStoresListeners, cb),
    getRemovedStoresSnapshot,
    () => EMPTY_REMOVED_IDS
  );
}

function addRemovedStoreIds(ids: string[]): void {
  if (typeof window === "undefined") return;
  const cleanIds = ids.map((id) => id.trim()).filter(Boolean);
  if (cleanIds.length === 0) return;
  try {
    const next = Array.from(
      new Set([...getRemovedStoresSnapshot(), ...cleanIds])
    );
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(REMOVED_STORES_STORAGE_KEY, serialized);
    cachedRemovedRaw = serialized;
    cachedRemovedArr = next;
    removedStoresListeners.forEach((fn) => fn());
  } catch {
    // Ignore storage write errors
  }
}

// --- QUICK ACCOUNT SWITCH (SAVED SESSIONS) ---
function getSavedSessionsSnapshot(): SavedAccountSession[] {
  if (typeof window === "undefined") return EMPTY_SAVED_SESSIONS;
  try {
    const raw = window.localStorage.getItem(SAVED_SESSIONS_KEY);
    if (!raw) return EMPTY_SAVED_SESSIONS;
    if (raw === cachedSavedSessionsRaw) return cachedSavedSessionsArr;
    const parsed = JSON.parse(raw) as SavedAccountSession[];
    cachedSavedSessionsRaw = raw;
    cachedSavedSessionsArr = Array.isArray(parsed)
      ? parsed.filter(
          (item) =>
            item &&
            (item.role === "buyer" || item.role === "seller") &&
            typeof item.email === "string" &&
            item.email.trim().length > 0 &&
            typeof item.name === "string"
        )
      : EMPTY_SAVED_SESSIONS;
    return cachedSavedSessionsArr;
  } catch {
    return EMPTY_SAVED_SESSIONS;
  }
}

export function useSavedSessions(): SavedAccountSession[] {
  return useSyncExternalStore(
    (cb) => subscribeKey(SAVED_SESSIONS_KEY, savedSessionsListeners, cb),
    getSavedSessionsSnapshot,
    () => EMPTY_SAVED_SESSIONS
  );
}

export function addOrUpdateSavedSession(session: SavedAccountSession): void {
  if (typeof window === "undefined") return;
  const email = normEmail(session.email);
  if (!email) return;
  const cleanSession: SavedAccountSession = {
    ...session,
    email,
    savedAt: session.savedAt || new Date().toISOString(),
  };
  try {
    const existing = getSavedSessionsSnapshot().filter(
      (s) => normEmail(s.email) !== email
    );
    const updated = [cleanSession, ...existing].slice(0, 15);
    const serialized = JSON.stringify(updated);
    window.localStorage.setItem(SAVED_SESSIONS_KEY, serialized);
    cachedSavedSessionsRaw = serialized;
    cachedSavedSessionsArr = updated;
    savedSessionsListeners.forEach((fn) => fn());
  } catch {
    // Ignore storage write error
  }
}

export function removeSavedSession(email: string): void {
  if (typeof window === "undefined") return;
  const target = normEmail(email);
  if (!target) return;
  try {
    const updated = getSavedSessionsSnapshot().filter(
      (s) => normEmail(s.email) !== target
    );
    const serialized = JSON.stringify(updated);
    window.localStorage.setItem(SAVED_SESSIONS_KEY, serialized);
    cachedSavedSessionsRaw = serialized;
    cachedSavedSessionsArr = updated;
    savedSessionsListeners.forEach((fn) => fn());
  } catch {
    // Ignore storage write error
  }
}

export function switchToSavedSession(
  email: string
): { ok: true; role: "buyer" | "seller" } | { ok: false } {
  const key = normEmail(email);
  if (!key) return { ok: false };

  const savedEntry = getSavedSessionsSnapshot().find(
    (s) => normEmail(s.email) === key
  );
  const buyersMap = getRegisteredBuyersMap();
  const sellersMap = getRegisteredSellersMap();

  if (savedEntry?.role === "seller" || (!savedEntry && sellersMap[key])) {
    const matchedSeller = sellersMap[key];
    if (matchedSeller) {
      logoutBuyer();
      saveSellerProfileAndStore(matchedSeller);
      return { ok: true, role: "seller" };
    }
  }

  const matchedBuyer = buyersMap[key];
  if (matchedBuyer) {
    logoutSeller();
    saveBuyerProfile(matchedBuyer);
    return { ok: true, role: "buyer" };
  }

  const fallbackSeller = sellersMap[key];
  if (fallbackSeller) {
    logoutBuyer();
    saveSellerProfileAndStore(fallbackSeller);
    return { ok: true, role: "seller" };
  }

  return { ok: false };
}

// --- ACTIVE BUYER SESSION ---
function getBuyerSnapshot(): BuyerProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(BUYER_STORAGE_KEY);
    if (!raw) return null;
    if (raw === cachedBuyerRaw) return cachedBuyerObj;
    const parsed = JSON.parse(raw) as Partial<BuyerProfile> | null;
    if (
      !parsed ||
      typeof parsed.email !== "string" ||
      !parsed.email.trim() ||
      typeof parsed.fullName !== "string"
    ) {
      cachedBuyerRaw = raw;
      cachedBuyerObj = null;
      return null;
    }
    cachedBuyerRaw = raw;
    cachedBuyerObj = {
      email: normEmail(parsed.email),
      password: typeof parsed.password === "string" ? parsed.password : "",
      fullName: parsed.fullName,
      phone: typeof parsed.phone === "string" ? parsed.phone : "",
      address: typeof parsed.address === "string" ? parsed.address : "",
      state: typeof parsed.state === "string" ? parsed.state : "",
      updatedAt:
        typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : "2026-12-01T10:00:00.000Z",
    };
    return cachedBuyerObj;
  } catch {
    return null;
  }
}

export function useBuyerProfile(): BuyerProfile | null {
  return useSyncExternalStore(
    (cb) => subscribeKey(BUYER_STORAGE_KEY, buyerListeners, cb),
    getBuyerSnapshot,
    () => null
  );
}

export function saveBuyerProfile(profile: BuyerProfile): void {
  if (typeof window === "undefined") return;
  const normalized: BuyerProfile = {
    ...profile,
    email: normEmail(profile.email),
  };
  persistRegisteredBuyer(normalized);
  addOrUpdateSavedSession({
    role: "buyer",
    email: normalized.email,
    name: normalized.fullName,
    savedAt: new Date().toISOString(),
  });
  try {
    const serialized = JSON.stringify(normalized);
    window.localStorage.setItem(BUYER_STORAGE_KEY, serialized);
    cachedBuyerRaw = serialized;
    cachedBuyerObj = normalized;
    buyerListeners.forEach((fn) => fn());
  } catch {
    // Ignore storage error
  }
}

export function logoutBuyer(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(BUYER_STORAGE_KEY);
    cachedBuyerRaw = null;
    cachedBuyerObj = null;
    buyerListeners.forEach((fn) => fn());
  } catch {
    // Ignore storage error
  }
}

export function authenticateBuyer(
  email: string,
  password: string
): { ok: true; buyer: BuyerProfile } | { ok: false; error: "invalid_credentials" } {
  const key = normEmail(email);
  const map = getRegisteredBuyersMap();
  const matched = map[key];
  if (!matched || matched.password !== password) {
    return { ok: false, error: "invalid_credentials" };
  }
  logoutSeller();
  saveBuyerProfile(matched);
  return { ok: true, buyer: matched };
}

export function registerBuyerAccount(
  profile: BuyerProfile
): { ok: true; buyer: BuyerProfile } | { ok: false; error: "email_exists" } {
  const key = normEmail(profile.email);
  const buyersMap = getRegisteredBuyersMap();
  const sellersMap = getRegisteredSellersMap();
  if (buyersMap[key] || sellersMap[key]) {
    return { ok: false, error: "email_exists" };
  }
  const clean: BuyerProfile = {
    ...profile,
    email: key,
  };
  logoutSeller();
  saveBuyerProfile(clean);
  return { ok: true, buyer: clean };
}

export function updateBuyerProfileDetails(
  updates: Pick<BuyerProfile, "fullName" | "phone" | "address" | "state">
): BuyerProfile | null {
  const current = getBuyerSnapshot();
  if (!current) return null;
  const updated: BuyerProfile = {
    ...current,
    fullName: updates.fullName.trim(),
    phone: updates.phone.trim(),
    address: updates.address.trim(),
    state: updates.state.trim(),
    updatedAt: new Date().toISOString(),
  };
  saveBuyerProfile(updated);
  return updated;
}

// --- ACTIVE SELLER SESSION ---
function getSellerSnapshot(): SellerProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SELLER_STORAGE_KEY);
    if (!raw) return null;
    if (raw === cachedSellerRaw) return cachedSellerObj;
    const parsed = JSON.parse(raw) as Partial<SellerProfile> | null;
    if (
      !parsed ||
      typeof parsed.id !== "string" ||
      typeof parsed.storeName !== "string"
    ) {
      cachedSellerRaw = raw;
      cachedSellerObj = null;
      return null;
    }
    cachedSellerRaw = raw;
    cachedSellerObj = {
      ...parsed,
      id: parsed.id,
      email:
        typeof parsed.email === "string" && parsed.email
          ? normEmail(parsed.email)
          : `${parsed.id}@kalasetu.in`,
      password: typeof parsed.password === "string" ? parsed.password : "",
      fullName: typeof parsed.fullName === "string" ? parsed.fullName : "",
      storeName: parsed.storeName,
      workPieceName:
        typeof parsed.workPieceName === "string" ? parsed.workPieceName : "",
      shopPhoto: typeof parsed.shopPhoto === "string" ? parsed.shopPhoto : "",
      workplacePhoto:
        typeof parsed.workplacePhoto === "string" ? parsed.workplacePhoto : "",
      workPiecePhotos: Array.isArray(parsed.workPiecePhotos)
        ? parsed.workPiecePhotos
        : [],
      aadhaarMasked:
        typeof parsed.aadhaarMasked === "string"
          ? parsed.aadhaarMasked
          : "XXXX XXXX XXXX",
      aadhaarLast4:
        typeof parsed.aadhaarLast4 === "string" ? parsed.aadhaarLast4 : "",
      phone: typeof parsed.phone === "string" ? parsed.phone : "",
      upiId: typeof parsed.upiId === "string" ? parsed.upiId : "",
      createdAt:
        typeof parsed.createdAt === "string"
          ? parsed.createdAt
          : "2026-12-01T10:00:00.000Z",
    };
    return cachedSellerObj;
  } catch {
    return null;
  }
}

export function useSellerProfile(): SellerProfile | null {
  return useSyncExternalStore(
    (cb) => subscribeKey(SELLER_STORAGE_KEY, sellerListeners, cb),
    getSellerSnapshot,
    () => null
  );
}

function getCustomStoresSnapshot(): SellerProfile[] {
  if (typeof window === "undefined") return EMPTY_STORES;
  try {
    const raw = window.localStorage.getItem(CUSTOM_STORES_STORAGE_KEY);
    if (!raw) return EMPTY_STORES;
    if (raw === cachedStoresRaw) return cachedStoresArr;
    const parsed = JSON.parse(raw) as SellerProfile[];
    cachedStoresRaw = raw;
    cachedStoresArr = Array.isArray(parsed)
      ? parsed
          .filter(
            (s) => s && typeof s.id === "string" && typeof s.storeName === "string"
          )
          .map((s) => ({
            ...s,
            email:
              typeof s.email === "string" ? s.email : `${s.id}@kalasetu.in`,
            workPiecePhotos: Array.isArray(s.workPiecePhotos)
              ? s.workPiecePhotos
              : [],
          }))
      : EMPTY_STORES;
    return cachedStoresArr;
  } catch {
    return EMPTY_STORES;
  }
}

export function useCustomSellerStores(): SellerProfile[] {
  return useSyncExternalStore(
    (cb) => subscribeKey(CUSTOM_STORES_STORAGE_KEY, storesListeners, cb),
    getCustomStoresSnapshot,
    () => EMPTY_STORES
  );
}

export function saveSellerProfileAndStore(seller: SellerProfile): void {
  if (typeof window === "undefined") return;
  const normalizedSeller: SellerProfile = {
    ...seller,
    email: normEmail(seller.email || `${seller.id}@kalasetu.in`),
  };
  const isSeededDemoStore = DEMO_SELLER_PROFILES.some(
    (d) => d.id === normalizedSeller.id
  );
  persistRegisteredSeller(normalizedSeller);
  addOrUpdateSavedSession({
    role: "seller",
    email: normalizedSeller.email,
    name: normalizedSeller.fullName || normalizedSeller.storeName,
    storeName: normalizedSeller.storeName,
    sellerId: normalizedSeller.id,
    savedAt: new Date().toISOString(),
  });

  try {
    const serialized = JSON.stringify(normalizedSeller);
    window.localStorage.setItem(SELLER_STORAGE_KEY, serialized);
    cachedSellerRaw = serialized;
    cachedSellerObj = normalizedSeller;
    sellerListeners.forEach((fn) => fn());

    if (!isSeededDemoStore) {
      const existing = getCustomStoresSnapshot().filter(
        (s) => s.id !== normalizedSeller.id
      );
      const updatedStores = [normalizedSeller, ...existing].slice(0, 12);
      const storesSerialized = JSON.stringify(updatedStores);
      window.localStorage.setItem(CUSTOM_STORES_STORAGE_KEY, storesSerialized);
      cachedStoresRaw = storesSerialized;
      cachedStoresArr = updatedStores;
      storesListeners.forEach((fn) => fn());
    }
  } catch {
    try {
      const leanSeller: SellerProfile = {
        ...normalizedSeller,
        workPiecePhotos: normalizedSeller.workPiecePhotos.slice(0, 1),
      };
      const serialized = JSON.stringify(leanSeller);
      window.localStorage.setItem(SELLER_STORAGE_KEY, serialized);
      cachedSellerRaw = serialized;
      cachedSellerObj = leanSeller;
      sellerListeners.forEach((fn) => fn());

      if (!isSeededDemoStore) {
        window.localStorage.setItem(
          CUSTOM_STORES_STORAGE_KEY,
          JSON.stringify([leanSeller])
        );
        cachedStoresRaw = null;
        storesListeners.forEach((fn) => fn());
      }
    } catch {
      // Ignore storage error
    }
  }
}

export function logoutSeller(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SELLER_STORAGE_KEY);
    cachedSellerRaw = null;
    cachedSellerObj = null;
    sellerListeners.forEach((fn) => fn());
  } catch {
    // Ignore storage error
  }
}

export function authenticateSeller(
  email: string,
  password: string
): { ok: true; seller: SellerProfile } | { ok: false; error: "invalid_credentials" } {
  const key = normEmail(email);
  const map = getRegisteredSellersMap();
  const matched = map[key];
  if (!matched || matched.password !== password) {
    return { ok: false, error: "invalid_credentials" };
  }
  logoutBuyer();
  saveSellerProfileAndStore(matched);
  return { ok: true, seller: matched };
}

export function authenticateUnified(
  email: string,
  password: string
):
  | { ok: true; role: "buyer"; buyer: BuyerProfile }
  | { ok: true; role: "seller"; seller: SellerProfile }
  | { ok: false; error: "invalid_credentials" } {
  const key = normEmail(email);
  const buyersMap = getRegisteredBuyersMap();
  const matchedBuyer = buyersMap[key];
  if (matchedBuyer && matchedBuyer.password === password) {
    logoutSeller();
    saveBuyerProfile(matchedBuyer);
    return { ok: true, role: "buyer", buyer: matchedBuyer };
  }

  const sellersMap = getRegisteredSellersMap();
  const matchedSeller = sellersMap[key];
  if (matchedSeller && matchedSeller.password === password) {
    logoutBuyer();
    saveSellerProfileAndStore(matchedSeller);
    return { ok: true, role: "seller", seller: matchedSeller };
  }

  return { ok: false, error: "invalid_credentials" };
}

export function registerSellerAccountAndStore(
  seller: SellerProfile,
  allowUpdateCurrent = false
): { ok: true; seller: SellerProfile } | { ok: false; error: "email_exists" } {
  const key = normEmail(seller.email);
  const buyersMap = getRegisteredBuyersMap();
  const sellersMap = getRegisteredSellersMap();
  const current = getSellerSnapshot();
  const isUpdatingSelf =
    allowUpdateCurrent && current && normEmail(current.email) === key;

  if (!isUpdatingSelf && (sellersMap[key] || buyersMap[key])) {
    return { ok: false, error: "email_exists" };
  }

  logoutBuyer();
  const finalized: SellerProfile = {
    ...seller,
    id: seller.id || `store-${Date.now().toString(36)}`,
    createdAt: seller.createdAt || new Date().toISOString(),
    email: key,
  };
  saveSellerProfileAndStore(finalized);
  return { ok: true, seller: finalized };
}

export function logoutActiveUser(): void {
  logoutBuyer();
  logoutSeller();
}

export function removeBuyerAccount(email: string): void {
  if (typeof window === "undefined") return;
  ensureInitialSeedInStorage(false);
  const key = normEmail(email);
  if (!key) return;

  try {
    const unified = readUnifiedAccountsFromStorage();
    delete unified.buyers[key];
    window.localStorage.setItem(
      REGISTERED_ACCOUNTS_KEY,
      JSON.stringify(unified)
    );

    const legacyRaw = window.localStorage.getItem(LEGACY_REGISTERED_BUYERS_KEY);
    if (legacyRaw) {
      const parsed = JSON.parse(legacyRaw) as Record<string, BuyerProfile>;
      if (parsed && typeof parsed === "object") {
        for (const k of Object.keys(parsed)) {
          if (normEmail(parsed[k]?.email || k) === key) {
            delete parsed[k];
          }
        }
        window.localStorage.setItem(
          LEGACY_REGISTERED_BUYERS_KEY,
          JSON.stringify(parsed)
        );
      }
    }
  } catch {
    // Ignore storage error
  }

  removeSavedSession(key);

  const remainingOrders = getAllOrdersSnapshot().filter(
    (o) => normEmail(o.buyerEmail) !== key
  );
  writeOrdersArray(remainingOrders);
  logoutBuyer();
}

export function removeSellerStoreAndAccount(seller: SellerProfile): void {
  if (typeof window === "undefined") return;
  ensureInitialSeedInStorage(false);
  const key = normEmail(seller.email);

  try {
    const unified = readUnifiedAccountsFromStorage();
    if (key) {
      delete unified.sellers[key];
    }
    for (const [k, s] of Object.entries(unified.sellers)) {
      if (s?.id === seller.id || (key && normEmail(s?.email) === key)) {
        delete unified.sellers[k];
      }
    }
    window.localStorage.setItem(
      REGISTERED_ACCOUNTS_KEY,
      JSON.stringify(unified)
    );

    const legacyRaw = window.localStorage.getItem(
      LEGACY_REGISTERED_SELLERS_KEY
    );
    if (legacyRaw) {
      const parsed = JSON.parse(legacyRaw) as Record<string, SellerProfile>;
      if (parsed && typeof parsed === "object") {
        for (const k of Object.keys(parsed)) {
          if (
            parsed[k]?.id === seller.id ||
            (key && normEmail(parsed[k]?.email || k) === key)
          ) {
            delete parsed[k];
          }
        }
        window.localStorage.setItem(
          LEGACY_REGISTERED_SELLERS_KEY,
          JSON.stringify(parsed)
        );
      }
    }
  } catch {
    // Ignore storage error
  }

  if (key) {
    removeSavedSession(key);
  }

  try {
    const remainingCustom = getCustomStoresSnapshot().filter(
      (s) => s.id !== seller.id && (!key || normEmail(s.email) !== key)
    );
    const serializedCustom = JSON.stringify(remainingCustom);
    window.localStorage.setItem(CUSTOM_STORES_STORAGE_KEY, serializedCustom);
    cachedStoresRaw = serializedCustom;
    cachedStoresArr = remainingCustom;
    storesListeners.forEach((fn) => fn());
  } catch {
    // Ignore storage error
  }

  addRemovedStoreIds([seller.id]);
  removePublishedItemsForSeller(seller.id, seller.storeName);

  try {
    const storeOverrides = { ...getStoreOverridesSnapshot() };
    if (storeOverrides[seller.id]) {
      delete storeOverrides[seller.id];
      const serializedOverrides = JSON.stringify(storeOverrides);
      window.localStorage.setItem(
        STORE_OVERRIDES_STORAGE_KEY,
        serializedOverrides
      );
      cachedStoreOverridesRaw = serializedOverrides;
      cachedStoreOverridesObj = storeOverrides;
      storeOverridesListeners.forEach((fn) => fn());
    }
  } catch {
    // Ignore storage error
  }

  void fetch(
    `/api/storefronts?sellerId=${encodeURIComponent(
      seller.id
    )}&storeName=${encodeURIComponent(seller.storeName)}`,
    { method: "DELETE" }
  ).catch(() => undefined);

  logoutSeller();
}

// --- ORDERS & TRACKING ---
function normalizeOrdersList(stored: OrderRecord[]): OrderRecord[] {
  const byId = new Map<string, OrderRecord>();
  for (const raw of stored) {
    if (!raw || typeof raw.orderId !== "string" || !raw.orderId) continue;
    const stepNum = Number(raw.trackingStep ?? 0);
    const trackingStep = (
      Number.isFinite(stepNum) ? Math.min(3, Math.max(0, Math.floor(stepNum))) : 0
    ) as OrderTrackingStep;
    byId.set(raw.orderId, {
      ...raw,
      buyerEmail: normEmail(raw.buyerEmail),
      createdAt:
        typeof raw.createdAt === "string" && raw.createdAt
          ? raw.createdAt
          : "2026-12-01T10:00:00.000Z",
      trackingStep,
    });
  }
  return Array.from(byId.values()).sort((a, b) =>
    String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? ""))
  );
}

function getAllOrdersSnapshot(): OrderRecord[] {
  if (typeof window === "undefined") return EMPTY_ORDERS;
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw === null) {
      return window.localStorage.getItem(REGISTERED_ACCOUNTS_KEY) === null
        ? SEEDED_SAMPLE_ORDERS
        : EMPTY_ORDERS;
    }
    if (raw === cachedOrdersRaw) return cachedOrdersArr;
    const parsed = JSON.parse(raw) as OrderRecord[];
    const valid = Array.isArray(parsed) ? parsed : [];
    cachedOrdersRaw = raw;
    cachedOrdersArr = normalizeOrdersList(valid);
    return cachedOrdersArr;
  } catch {
    return EMPTY_ORDERS;
  }
}

export function useBuyerOrders(buyerEmail?: string | null): OrderRecord[] {
  const allOrders = useSyncExternalStore(
    (cb) => subscribeKey(ORDERS_STORAGE_KEY, ordersListeners, cb),
    getAllOrdersSnapshot,
    () => EMPTY_ORDERS
  );

  return useMemo(() => {
    const target = normEmail(buyerEmail);
    if (!target) return [];
    return allOrders.filter(
      (o) => Boolean(o?.buyerEmail) && normEmail(o.buyerEmail) === target
    );
  }, [allOrders, buyerEmail]);
}

function writeOrdersArray(orders: OrderRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    const normalized = normalizeOrdersList(orders.slice(0, 60));
    const serialized = JSON.stringify(normalized);
    window.localStorage.setItem(ORDERS_STORAGE_KEY, serialized);
    cachedOrdersRaw = serialized;
    cachedOrdersArr = normalized;
    ordersListeners.forEach((fn) => fn());
  } catch {
    // Ignore storage error
  }
}

export function saveOrderRecord(order: OrderRecord): void {
  const current = getAllOrdersSnapshot();
  const updated = [order, ...current.filter((o) => o.orderId !== order.orderId)];
  writeOrdersArray(updated);
}

export function saveOrderRecordWithIdempotency(
  order: OrderRecord,
  clientRequestKey: string
): { order: OrderRecord; duplicatePrevented: boolean } {
  const current = getAllOrdersSnapshot();
  const existingByKey = current.find(
    (o) =>
      (o.clientRequestKey && o.clientRequestKey === clientRequestKey) ||
      o.orderId === order.orderId
  );
  if (existingByKey) {
    return { order: existingByKey, duplicatePrevented: true };
  }
  if (processedOrderKeys.has(clientRequestKey)) {
    const fallbackExisting = current[0] ?? order;
    return { order: fallbackExisting, duplicatePrevented: true };
  }
  processedOrderKeys.add(clientRequestKey);
  const fullRecord: OrderRecord = {
    ...order,
    buyerEmail: normEmail(order.buyerEmail),
    clientRequestKey,
  };
  const updated = [fullRecord, ...current];
  writeOrdersArray(updated);
  return { order: fullRecord, duplicatePrevented: false };
}

export function advanceOrderTrackingStep(orderId: string): void {
  const current = getAllOrdersSnapshot();
  const updated = current.map((o) => {
    if (o.orderId !== orderId) return o;
    const nextStep = Math.min(3, (o.trackingStep ?? 0) + 1) as OrderTrackingStep;
    return { ...o, trackingStep: nextStep };
  });
  writeOrdersArray(updated);
}

export function setOrderTrackingStep(
  orderId: string,
  nextStep: OrderTrackingStep
): void {
  ensureInitialSeedInStorage(false);
  const clamped = Math.min(3, Math.max(0, nextStep)) as OrderTrackingStep;
  const current = getAllOrdersSnapshot();
  const updated = current.map((o) =>
    o.orderId === orderId ? { ...o, trackingStep: clamped } : o
  );
  writeOrdersArray(updated);
}

const DEMO_BUYER_PRESETS = [
  {
    name: "Arundhati Nair",
    email: "arundhati.demo@kalasetu.in",
    phone: "919847112233",
    address: "18 Panampilly Nagar, Kochi 682036",
    state: "Kerala",
    paymentMethod: "upi" as const,
  },
  {
    name: "Siddharth Malhotra",
    email: "siddharth.demo@kalasetu.in",
    phone: "919810334455",
    address: "B-24 Greater Kailash I, New Delhi 110048",
    state: "Delhi (NCT / UT)",
    paymentMethod: "card" as const,
  },
  {
    name: "Pallavi Kulkarni",
    email: "pallavi.demo@kalasetu.in",
    phone: "919822990011",
    address: "102 Prabhat Road, Deccan, Pune 411004",
    state: "Maharashtra",
    paymentMethod: "cod" as const,
  },
];

export function simulateDemoOrderForSeller(
  seller: SellerProfile,
  sellerItems: ShopListing[]
): OrderRecord {
  ensureInitialSeedInStorage(false);
  const current = getAllOrdersSnapshot();
  const activeItem =
    sellerItems.find((it) => !it.outOfStock) ?? sellerItems[0];
  const preset = DEMO_BUYER_PRESETS[current.length % DEMO_BUYER_PRESETS.length];
  const unitPrice =
    activeItem?.customAskingPrice ?? activeItem?.pricing?.recommendedFloor ?? 1490;
  const itemTitle =
    activeItem?.productTitle || seller.workPieceName || seller.storeName;
  const itemImage =
    activeItem?.photos?.warmStudioDataUrl ||
    activeItem?.photos?.whiteCatalogDataUrl ||
    seller.workPiecePhotos?.[0] ||
    seller.shopPhoto ||
    "/samples/terracotta-diya.jpg";
  const orderId = `KS-DEMO-${Date.now().toString(36).slice(-5).toUpperCase()}`;

  const demoOrder: OrderRecord = {
    orderId,
    buyerEmail: preset.email,
    sellerId: seller.id,
    createdAt: new Date().toISOString(),
    itemId: activeItem?.id || seller.id,
    itemTitle,
    storeName: seller.storeName,
    itemImage,
    quantity: 1,
    unitPrice,
    totalAmount: unitPrice,
    customerName: preset.name,
    customerPhone: preset.phone,
    deliveryAddress: preset.address,
    deliveryState: preset.state,
    paymentMethod: preset.paymentMethod,
    trackingStep: 0,
  };

  saveOrderRecord(demoOrder);
  return demoOrder;
}

export function useAllOrders(): OrderRecord[] {
  return useSyncExternalStore(
    (cb) => subscribeKey(ORDERS_STORAGE_KEY, ordersListeners, cb),
    getAllOrdersSnapshot,
    () => EMPTY_ORDERS
  );
}

export function useSellerOrders(
  seller: SellerProfile | null,
  sellerItemIds: string[] = []
): OrderRecord[] {
  const allOrders = useAllOrders();

  return useMemo(() => {
    if (!seller) return [];
    const itemIdSet = new Set(sellerItemIds);
    const seededOrigName =
      SEEDED_SHOP_STORES.find((s) => s.id === seller.id)?.shopName ?? "";
    const normalizedStoreName = seller.storeName.trim().toLowerCase();
    const normalizedOrigName = seededOrigName.trim().toLowerCase();

    return allOrders.filter((order) => {
      if (order.sellerId && order.sellerId === seller.id) return true;
      if (itemIdSet.has(order.itemId)) return true;
      const orderStore = (order.storeName ?? "").trim().toLowerCase();
      if (!orderStore) return false;
      if (orderStore === normalizedStoreName) return true;
      if (normalizedOrigName && orderStore === normalizedOrigName) return true;
      return false;
    });
  }, [allOrders, seller, sellerItemIds]);
}

// --- STORE & ITEM OVERRIDES (LIVE DASHBOARD EDITS REFLECT IN MARKETPLACE) ---
function getStoreOverridesSnapshot(): Record<string, StoreOverride> {
  if (typeof window === "undefined") return EMPTY_STORE_OVERRIDES;
  try {
    const raw = window.localStorage.getItem(STORE_OVERRIDES_STORAGE_KEY);
    if (!raw) return EMPTY_STORE_OVERRIDES;
    if (raw === cachedStoreOverridesRaw) return cachedStoreOverridesObj;
    const parsed = JSON.parse(raw) as Record<string, StoreOverride>;
    cachedStoreOverridesRaw = raw;
    cachedStoreOverridesObj =
      parsed && typeof parsed === "object" ? parsed : EMPTY_STORE_OVERRIDES;
    return cachedStoreOverridesObj;
  } catch {
    return EMPTY_STORE_OVERRIDES;
  }
}

export function useSellerStoreOverrides(): Record<string, StoreOverride> {
  return useSyncExternalStore(
    (cb) =>
      subscribeKey(STORE_OVERRIDES_STORAGE_KEY, storeOverridesListeners, cb),
    getStoreOverridesSnapshot,
    () => EMPTY_STORE_OVERRIDES
  );
}

export function updateSellerStoreDetails(
  seller: SellerProfile,
  patch: Partial<StoreOverride>
): SellerProfile {
  ensureInitialSeedInStorage(false);
  const nowIso = new Date().toISOString();

  const updatedSeller: SellerProfile = {
    ...seller,
    storeName: patch.storeName?.trim() || seller.storeName,
    fullName: patch.fullName?.trim() || seller.fullName,
    workPieceName: patch.workPieceName?.trim() || seller.workPieceName,
    phone: patch.phone?.trim() || seller.phone,
    upiId: patch.upiId !== undefined ? patch.upiId.trim() : seller.upiId,
    city: patch.city !== undefined ? patch.city.trim() : seller.city,
    state: patch.state !== undefined ? patch.state.trim() : seller.state,
    location:
      patch.location?.trim() ||
      [patch.city?.trim() || seller.city, patch.state?.trim() || seller.state]
        .filter(Boolean)
        .join(", ") ||
      seller.location,
    shopPhoto: patch.shopPhoto || seller.shopPhoto,
    workplacePhoto: patch.workplacePhoto || seller.workplacePhoto,
  };

  if (typeof window !== "undefined") {
    try {
      const overrides = { ...getStoreOverridesSnapshot() };
      overrides[updatedSeller.id] = {
        ...(overrides[updatedSeller.id] ?? {}),
        ...patch,
        storeName: updatedSeller.storeName,
        fullName: updatedSeller.fullName,
        workPieceName: updatedSeller.workPieceName,
        phone: updatedSeller.phone,
        upiId: updatedSeller.upiId,
        city: updatedSeller.city,
        state: updatedSeller.state,
        location: updatedSeller.location,
        shopPhoto: updatedSeller.shopPhoto,
        workplacePhoto: updatedSeller.workplacePhoto,
        updatedAt: nowIso,
      };
      const serializedOverrides = JSON.stringify(overrides);
      window.localStorage.setItem(
        STORE_OVERRIDES_STORAGE_KEY,
        serializedOverrides
      );
      cachedStoreOverridesRaw = serializedOverrides;
      cachedStoreOverridesObj = overrides;
      storeOverridesListeners.forEach((fn) => fn());
    } catch {
      // Ignore quota errors
    }
  }

  saveSellerProfileAndStore(updatedSeller);
  syncSellerMetadataInPublishedShops(updatedSeller.id, {
    storeName: updatedSeller.storeName,
    phone: updatedSeller.phone,
    upiId: updatedSeller.upiId,
    location: updatedSeller.location,
    shopPhoto: updatedSeller.shopPhoto,
    workplacePhoto: updatedSeller.workplacePhoto,
  });

  return updatedSeller;
}

function getItemOverridesSnapshot(): Record<string, StoreItemOverride> {
  if (typeof window === "undefined") return EMPTY_ITEM_OVERRIDES;
  try {
    const raw = window.localStorage.getItem(ITEM_OVERRIDES_STORAGE_KEY);
    if (!raw) return EMPTY_ITEM_OVERRIDES;
    if (raw === cachedItemOverridesRaw) return cachedItemOverridesObj;
    const parsed = JSON.parse(raw) as Record<string, StoreItemOverride>;
    cachedItemOverridesRaw = raw;
    cachedItemOverridesObj =
      parsed && typeof parsed === "object" ? parsed : EMPTY_ITEM_OVERRIDES;
    return cachedItemOverridesObj;
  } catch {
    return EMPTY_ITEM_OVERRIDES;
  }
}

export function useStoreItemOverrides(): Record<string, StoreItemOverride> {
  return useSyncExternalStore(
    (cb) =>
      subscribeKey(ITEM_OVERRIDES_STORAGE_KEY, itemOverridesListeners, cb),
    getItemOverridesSnapshot,
    () => EMPTY_ITEM_OVERRIDES
  );
}

export function updateStoreItemOverride(
  itemId: string,
  patch: Partial<StoreItemOverride>
): void {
  if (typeof window === "undefined") return;
  try {
    const current = { ...getItemOverridesSnapshot() };
    current[itemId] = {
      ...(current[itemId] ?? {}),
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    const serialized = JSON.stringify(current);
    window.localStorage.setItem(ITEM_OVERRIDES_STORAGE_KEY, serialized);
    cachedItemOverridesRaw = serialized;
    cachedItemOverridesObj = current;
    itemOverridesListeners.forEach((fn) => fn());
  } catch {
    // Ignore storage errors
  }

  syncItemPatchInPublishedShops(itemId, {
    customPrice: patch.customPrice,
    outOfStock: patch.outOfStock,
    removed: patch.removed,
  });
}

export function maskAadhaarInput(rawDigits: string): {
  digits: string;
  formatted: string;
  masked: string;
  last4: string;
  valid: boolean;
} {
  const digits = rawDigits.replace(/\D/g, "").slice(0, 12);
  const groups = digits.match(/.{1,4}/g) ?? [];
  const formatted = groups.join(" ");
  const last4 = digits.slice(-4);
  const masked =
    digits.length >= 4 ? `XXXX XXXX ${last4}` : "XXXX XXXX XXXX";
  return {
    digits,
    formatted,
    masked,
    last4,
    valid: digits.length === 12,
  };
}
