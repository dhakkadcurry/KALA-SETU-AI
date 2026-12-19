"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { CheckCircle2, X } from "lucide-react";
import {
  clearFlashToast,
  ensureInitialSeedInStorage,
  useFlashToast,
} from "@/lib/authStore";
import { useThemeMode } from "@/lib/preferences";
import {
  SUPPORTED_LANGUAGES,
  SupportedLanguage,
  LanguageMeta,
} from "@/lib/types";
import { TRANSLATIONS, TranslationDictionary } from "@/data/translations";

const LANGUAGE_STORAGE_KEY = "kalasetu_language_v1";
const languageListeners = new Set<() => void>();

function subscribeLanguage(callback: () => void) {
  languageListeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === LANGUAGE_STORAGE_KEY) {
      callback();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    languageListeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getClientLanguageSnapshot(): SupportedLanguage {
  if (typeof window === "undefined") return "hi";
  try {
    const raw = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (raw && ["en", "hi", "bn", "mr", "ta", "gu"].includes(raw)) {
      return raw as SupportedLanguage;
    }
  } catch {
    // Ignore storage restriction errors
  }
  return "hi";
}

function getServerLanguageSnapshot(): SupportedLanguage {
  return "hi";
}

interface LanguageContextValue {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: TranslationDictionary;
  langMeta: LanguageMeta;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [theme] = useThemeMode();

  useEffect(() => {
    ensureInitialSeedInStorage(true);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = theme;
    }
  }, [theme]);

  const language = useSyncExternalStore(
    subscribeLanguage,
    getClientLanguageSnapshot,
    getServerLanguageSnapshot
  );
  const flashToast = useFlashToast();

  const setLanguage = useCallback((nextLang: SupportedLanguage) => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
      } catch {
        // Ignore storage write errors
      }
      languageListeners.forEach((listener) => listener());
    }
  }, []);

  const t = TRANSLATIONS[language] ?? TRANSLATIONS.hi;
  const langMeta =
    SUPPORTED_LANGUAGES.find((item) => item.code === language) ??
    SUPPORTED_LANGUAGES[0];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, langMeta }}>
      {children}
      {flashToast && (
        <div
          role="status"
          aria-live="polite"
          data-testid="kalasetu-flash-toast"
          className="fixed bottom-5 right-5 z-50 flex max-w-md items-center gap-3 rounded-2xl border border-[#e2c48d]/45 bg-[#1c1a18]/95 px-4 py-3 text-xs sm:text-sm font-semibold text-[#faf7f2] shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#f08046]" />
          <span className="flex-1">{flashToast.message}</span>
          <button
            type="button"
            onClick={() => clearFlashToast()}
            aria-label={t.dangerZone.dismissToastAria}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#faf7f2]/70 hover:text-[#faf7f2] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
