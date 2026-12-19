"use client";

import { useCallback, useSyncExternalStore } from "react";

const LOW_DATA_KEY = "kalasetu_low_data_mode_v1";
const ARTISAN_CONTACT_KEY = "kalasetu_artisan_contact_v1";

const lowDataListeners = new Set<() => void>();
const contactListeners = new Set<() => void>();
const EMPTY_CONTACT = { phone: "", upiId: "" };
let cachedRawContact: string | null = null;
let cachedContactObj = EMPTY_CONTACT;

function subscribeLowData(cb: () => void) {
  lowDataListeners.add(cb);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === LOW_DATA_KEY) cb();
  };
  const mql =
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  mql?.addEventListener("change", cb);

  return () => {
    lowDataListeners.delete(cb);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
    mql?.removeEventListener("change", cb);
  };
}

function getLowDataSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const stored = window.localStorage.getItem(LOW_DATA_KEY);
    if (stored === "true") return true;
    if (stored === "false") return false;
    return Boolean(
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    );
  } catch {
    return false;
  }
}

function getLowDataServerSnapshot(): boolean {
  return false;
}

export function useLowDataMode(): [boolean, (val: boolean) => void] {
  const lowData = useSyncExternalStore(
    subscribeLowData,
    getLowDataSnapshot,
    getLowDataServerSnapshot
  );

  const setLowData = useCallback((val: boolean) => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(LOW_DATA_KEY, val ? "true" : "false");
      } catch {
        // Ignore storage write errors
      }
      lowDataListeners.forEach((fn) => fn());
    }
  }, []);

  return [lowData, setLowData];
}

function subscribeContact(cb: () => void) {
  contactListeners.add(cb);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === ARTISAN_CONTACT_KEY) cb();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    contactListeners.delete(cb);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getContactSnapshot(): { phone: string; upiId: string } {
  if (typeof window === "undefined") return EMPTY_CONTACT;
  try {
    const raw = window.localStorage.getItem(ARTISAN_CONTACT_KEY);
    if (!raw) return EMPTY_CONTACT;
    if (raw === cachedRawContact) return cachedContactObj;
    const parsed = JSON.parse(raw) as { phone?: string; upiId?: string };
    cachedRawContact = raw;
    cachedContactObj = {
      phone: parsed.phone ?? "",
      upiId: parsed.upiId ?? "",
    };
    return cachedContactObj;
  } catch {
    return EMPTY_CONTACT;
  }
}

function getContactServerSnapshot(): { phone: string; upiId: string } {
  return EMPTY_CONTACT;
}

export function useSavedArtisanContact(): { phone: string; upiId: string } {
  return useSyncExternalStore(
    subscribeContact,
    getContactSnapshot,
    getContactServerSnapshot
  );
}

export function saveArtisanContact(phone: string, upiId: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      ARTISAN_CONTACT_KEY,
      JSON.stringify({ phone, upiId })
    );
    contactListeners.forEach((fn) => fn());
  } catch {
    // Ignore storage error
  }
}

export type ThemeMode = "dark" | "light";
const THEME_KEY = "kalasetu_theme_v1";
const themeListeners = new Set<() => void>();

function subscribeTheme(cb: () => void) {
  themeListeners.add(cb);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === THEME_KEY) cb();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    themeListeners.delete(cb);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getThemeSnapshot(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    return raw === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function getThemeServerSnapshot(): ThemeMode {
  return "dark";
}

export function useThemeMode(): [ThemeMode, (mode: ThemeMode) => void] {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  const setTheme = useCallback((mode: ThemeMode) => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(THEME_KEY, mode);
      } catch {
        // Ignore storage write errors
      }
      document.documentElement.dataset.theme = mode;
      themeListeners.forEach((fn) => fn());
    }
  }, []);

  return [theme, setTheme];
}
