"use client";

import React, { useRef, useState } from "react";
import {
  Columns2,
  MoveHorizontal,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useLowDataMode } from "@/lib/preferences";
import { StudioPhotos } from "@/lib/types";
import CraftImage from "./CraftImage";

type StudioBackdrop = "terracotta" | "linen" | "daylight";
type CompareViewMode = "slider" | "side-by-side";

interface BeforeAfterSliderProps {
  photos: StudioPhotos;
  title: string;
}

export default function BeforeAfterSlider({
  photos,
  title,
}: BeforeAfterSliderProps) {
  const { t } = useLanguage();
  const [lowDataMode] = useLowDataMode();
  const [sliderPos, setSliderPos] = useState(56);
  const [backdropMode, setBackdropMode] =
    useState<StudioBackdrop>("terracotta");
  const [viewMode, setViewMode] = useState<CompareViewMode>("slider");
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const afterSrc =
    backdropMode === "linen"
      ? photos.linenStudioDataUrl || photos.whiteCatalogDataUrl
      : backdropMode === "daylight"
      ? photos.daylightStudioDataUrl || photos.whiteCatalogDataUrl
      : photos.warmStudioDataUrl;

  const afterFilterClass =
    backdropMode === "linen" && !photos.linenStudioDataUrl
      ? "brightness-[1.04] contrast-[1.03] sepia-[0.06]"
      : backdropMode === "daylight" && !photos.daylightStudioDataUrl
      ? "brightness-[1.08] contrast-[1.05] saturate-[1.05]"
      : "";

  const activeBackdropLabel =
    backdropMode === "linen"
      ? t.slider.backdropLinen
      : backdropMode === "daylight"
      ? t.slider.backdropDaylight
      : t.slider.backdropTerracotta;

  const updateFromPointer = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(98, Math.max(2, pct)));
  };

  const afterBadge =
    photos.enhancementMode === "removebg"
      ? t.slider.removeBgBadge
      : photos.enhancementMode === "local-ai-cutout"
      ? t.slider.localAiCutoutBadge
      : activeBackdropLabel.toUpperCase();

  return (
    <div className="space-y-3">
      {/* Header + View Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-[#e2c48d]">
          {t.slider.heading}
        </span>

        <div className="inline-flex rounded-full border border-white/15 bg-[#141312]/85 p-0.5">
          <button
            type="button"
            data-testid="studio-view-slider"
            aria-pressed={viewMode === "slider"}
            onClick={() => setViewMode("slider")}
            className={`min-h-[34px] rounded-full px-3 text-[11px] font-semibold transition-all inline-flex items-center gap-1.5 ${
              viewMode === "slider"
                ? "bg-[#e2c48d] text-[#141312]"
                : "text-[#faf7f2]/75 hover:text-[#faf7f2]"
            }`}
          >
            <MoveHorizontal className="h-3.5 w-3.5" />
            {t.slider.viewSlider}
          </button>
          <button
            type="button"
            data-testid="studio-view-side-by-side"
            aria-pressed={viewMode === "side-by-side"}
            onClick={() => setViewMode("side-by-side")}
            className={`min-h-[34px] rounded-full px-3 text-[11px] font-semibold transition-all inline-flex items-center gap-1.5 ${
              viewMode === "side-by-side"
                ? "bg-[#e2c48d] text-[#141312]"
                : "text-[#faf7f2]/75 hover:text-[#faf7f2]"
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" />
            {t.slider.viewSideBySide}
          </button>
        </div>
      </div>

      {/* 3 Studio Backdrop Toggles */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#e2c48d]/20 bg-[#141312]/80 p-1">
        {(
          [
            {
              id: "terracotta" as const,
              label: t.slider.backdropTerracotta,
              swatch: "bg-[#c8774e]",
              icon: Sun,
            },
            {
              id: "linen" as const,
              label: t.slider.backdropLinen,
              swatch: "bg-[#e8dfd0]",
              icon: Sparkles,
            },
            {
              id: "daylight" as const,
              label: t.slider.backdropDaylight,
              swatch: "bg-[#eef4f8]",
              icon: Sun,
            },
          ] as const
        ).map((bg) => {
          const active = backdropMode === bg.id;
          return (
            <button
              key={bg.id}
              type="button"
              data-testid={`backdrop-toggle-${bg.id}`}
              aria-pressed={active}
              onClick={() => setBackdropMode(bg.id)}
              className={`min-h-[38px] flex-1 min-w-[110px] rounded-xl px-3 text-[11px] font-semibold transition-all inline-flex items-center justify-center gap-1.5 ${
                active
                  ? "bg-gradient-to-r from-[#f08046] to-[#e2c48d] text-[#141312] shadow-sm"
                  : "text-[#faf7f2]/80 hover:bg-white/5 hover:text-[#faf7f2]"
              }`}
            >
              <span
                className={`h-3 w-3 shrink-0 rounded-full border border-black/25 ${bg.swatch}`}
              />
              <span className="truncate">{bg.label}</span>
            </button>
          );
        })}
      </div>

      {viewMode === "slider" ? (
        <>
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLDivElement).setPointerCapture(
                e.pointerId
              );
              updateFromPointer(e.clientX);
            }}
            onPointerMove={(e) => {
              if (draggingRef.current) {
                updateFromPointer(e.clientX);
              }
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
            className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#e2c48d]/25 bg-[#141312] select-none touch-none cursor-ew-resize shadow-2xl"
          >
            <CraftImage
              src={afterSrc}
              alt={`${title} ${activeBackdropLabel}`}
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              draggable={false}
              lowData={lowDataMode}
              fallbackLabel={title}
              className={`object-cover ${afterFilterClass}`}
            />

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <CraftImage
                src={photos.rawDataUrl}
                alt={`${title} raw upload`}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                draggable={false}
                lowData={lowDataMode}
                fallbackLabel={title}
                className="object-cover"
              />
            </div>

            <div className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#141312]/80 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#faf7f2] backdrop-blur-md border border-white/10">
              {t.slider.rawBadge}
            </div>
            <div className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#1c1a18]/85 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#e2c48d] backdrop-blur-md border border-[#e2c48d]/30">
              {afterBadge}
            </div>

            <div
              className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-gradient-to-b from-[#e2c48d] via-[#f08046] to-[#e2c48d] shadow-[0_0_16px_rgba(240,128,70,0.85)]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#faf7f2] bg-[#1c1a18]/95 text-[#e2c48d] shadow-xl">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 px-1">
            <span className="shrink-0 whitespace-nowrap text-[11px] text-[#faf7f2]/60">
              {t.slider.before}
            </span>
            <input
              type="range"
              min={2}
              max={98}
              value={Math.round(sliderPos)}
              aria-label="Compare raw photo and AI studio photo"
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#e2c48d]/20 accent-[#f08046]"
            />
            <span className="shrink-0 whitespace-nowrap text-[11px] text-[#e2c48d]">
              {t.slider.after}
            </span>
          </div>
        </>
      ) : (
        <div
          data-testid="studio-side-by-side-grid"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/15 bg-[#141312]">
            <CraftImage
              src={photos.rawDataUrl}
              alt={`${title} raw upload`}
              fill
              sizes="(max-width: 1024px) 100vw, 240px"
              draggable={false}
              lowData={lowDataMode}
              fallbackLabel={title}
              className="object-cover"
            />
            <div className="pointer-events-none absolute top-2.5 left-2.5 rounded-full bg-[#141312]/85 px-2.5 py-1 text-[10px] font-semibold text-[#faf7f2] border border-white/15">
              {t.slider.rawBadge}
            </div>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#e2c48d]/35 bg-[#141312]">
            <CraftImage
              src={afterSrc}
              alt={`${title} ${activeBackdropLabel}`}
              fill
              sizes="(max-width: 1024px) 100vw, 240px"
              draggable={false}
              lowData={lowDataMode}
              fallbackLabel={title}
              className={`object-cover ${afterFilterClass}`}
            />
            <div className="pointer-events-none absolute top-2.5 left-2.5 rounded-full bg-[#1c1a18]/90 px-2.5 py-1 text-[10px] font-semibold text-[#e2c48d] border border-[#e2c48d]/35">
              {afterBadge}
            </div>
          </div>
        </div>
      )}

      {/* Authenticity Preservation Badge */}
      <div
        data-testid="studio-authenticity-badge"
        className="flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2 text-[11px] font-semibold text-emerald-300"
      >
        <ShieldCheck className="h-4 w-4 shrink-0" />
        <span>{t.slider.authenticityBadge}</span>
      </div>
    </div>
  );
}
