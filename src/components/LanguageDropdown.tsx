"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SUPPORTED_LANGUAGES, SupportedLanguage } from "@/lib/types";

export default function LanguageDropdown() {
  const { language, setLanguage, langMeta, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      SUPPORTED_LANGUAGES.findIndex((l) => l.code === language)
    )
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (open) {
      optionRefs.current[activeIndex]?.focus();
    }
  }, [open, activeIndex]);

  const handleToggle = () => {
    if (!open) {
      const idx = Math.max(
        0,
        SUPPORTED_LANGUAGES.findIndex((l) => l.code === language)
      );
      setActiveIndex(idx);
    }
    setOpen((prev) => !prev);
  };

  const handleSelect = (code: SupportedLanguage) => {
    setLanguage(code);
    setOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!open) {
      if (
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "Enter" ||
        event.key === " "
      ) {
        event.preventDefault();
        const idx = Math.max(
          0,
          SUPPORTED_LANGUAGES.findIndex((l) => l.code === language)
        );
        setActiveIndex(idx);
        setOpen(true);
      }
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % SUPPORTED_LANGUAGES.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (prev) =>
          (prev - 1 + SUPPORTED_LANGUAGES.length) % SUPPORTED_LANGUAGES.length
      );
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(SUPPORTED_LANGUAGES.length - 1);
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        id="navbar-language-select"
        type="button"
        data-testid="language-dropdown-trigger"
        aria-label={t.nav.languageLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="kalasetu-language-listbox"
        onClick={handleToggle}
        className={`min-h-[36px] inline-flex items-center gap-1.5 rounded-full border px-2.5 sm:px-3 text-xs font-semibold backdrop-blur-md transition-all cursor-pointer whitespace-nowrap ${
          open
            ? "border-[#f08046]/70 bg-[#1c1a18] text-[#faf7f2] shadow-[0_0_20px_rgba(240,128,70,0.22)]"
            : "border-[#e2c48d]/35 bg-[#1c1a18]/90 text-[#e2c48d] hover:border-[#f08046]/60 hover:text-[#faf7f2]"
        }`}
      >
        <Globe2 className="h-3.5 w-3.5 shrink-0 text-[#f08046]" />
        <span className="max-w-[92px] truncate">{langMeta.nativeLabel}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#e2c48d] transition-transform duration-200 ${
            open ? "rotate-180 text-[#f08046]" : ""
          }`}
        />
      </button>

      {open && (
        <div
          id="kalasetu-language-listbox"
          role="listbox"
          data-testid="language-dropdown-menu"
          aria-label={t.nav.languageLabel}
          className="absolute right-0 mt-2 w-52 origin-top-right rounded-2xl border border-[#e2c48d]/45 bg-[#1c1a18] p-1.5 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.62)] z-[60] space-y-0.5 transition-all"
        >
          <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#e2c48d]/80 border-b border-white/10 mb-1 flex items-center gap-1.5">
            <Globe2 className="h-3 w-3 text-[#f08046]" />
            <span>{t.nav.languageLabel}</span>
          </div>

          {SUPPORTED_LANGUAGES.map((lang, idx) => {
            const isSelected = lang.code === language;
            return (
              <button
                key={lang.code}
                ref={(el) => {
                  optionRefs.current[idx] = el;
                }}
                type="button"
                role="option"
                data-testid={`language-option-${lang.code}`}
                aria-selected={isSelected}
                onClick={() => handleSelect(lang.code)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`w-full rounded-xl px-3 py-2 text-left text-xs transition-all flex items-center justify-between gap-2 cursor-pointer focus:outline-none ${
                  isSelected
                    ? "border border-[#f08046]/45 bg-gradient-to-r from-[#f08046]/20 to-[#e2c48d]/15 font-bold text-[#faf7f2]"
                    : "border border-transparent text-[#faf7f2]/85 hover:bg-white/10 hover:text-[#faf7f2] focus:bg-white/10"
                }`}
              >
                <span className="flex flex-col leading-tight">
                  <span className="text-xs font-semibold">
                    {lang.nativeLabel}
                  </span>
                  <span className="text-[10px] text-[#e2c48d]/85">
                    {lang.label}
                  </span>
                </span>
                {isSelected && (
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f08046]/25 text-[#f08046]">
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
