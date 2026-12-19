"use client";

import React, { useState } from "react";
import Image, { ImageProps } from "next/image";

const FALLBACK_CRAFT_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
      <defs>
        <radialGradient id="bg" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stop-color="#3b261d"/>
          <stop offset="100%" stop-color="#141312"/>
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill="url(#bg)"/>
      <circle cx="200" cy="200" r="118" fill="none" stroke="#e2c48d" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="6 6"/>
      <circle cx="200" cy="200" r="84" fill="none" stroke="#f08046" stroke-opacity="0.55" stroke-width="2"/>
      <path d="M165 215 Q200 165 235 215 Q200 245 165 215 Z" fill="#f08046" fill-opacity="0.4" stroke="#e2c48d" stroke-width="2"/>
      <text x="200" y="295" font-family="Georgia,serif" font-size="18" fill="#e2c48d" text-anchor="middle">KalaSetu Artisan Craft</text>
    </svg>`
  );

type CraftImageProps = Omit<ImageProps, "onError" | "src"> & {
  src?: string | null;
  lowData?: boolean;
  fallbackLabel?: string;
};

function buildFallbackCraftSvg(label?: string): string {
  const cleanText = (label || "KalaSetu Artisan Craft")
    .replace(/[<>&"']/g, "")
    .slice(0, 34);
  return (
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
      <defs>
        <radialGradient id="bg" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stop-color="#3b261d"/>
          <stop offset="100%" stop-color="#141312"/>
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill="url(#bg)"/>
      <circle cx="200" cy="190" r="112" fill="none" stroke="#e2c48d" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="6 6"/>
      <circle cx="200" cy="190" r="80" fill="none" stroke="#f08046" stroke-opacity="0.55" stroke-width="2"/>
      <path d="M165 205 Q200 155 235 205 Q200 235 165 205 Z" fill="#f08046" fill-opacity="0.4" stroke="#e2c48d" stroke-width="2"/>
      <text x="200" y="295" font-family="Georgia,serif" font-size="16" fill="#e2c48d" text-anchor="middle">${cleanText}</text>
    </svg>`
    )
  );
}

export default function CraftImage({
  src,
  alt,
  lowData = false,
  fallbackLabel,
  className = "",
  ...rest
}: CraftImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const cleanSrc = typeof src === "string" && src.trim() ? src.trim() : "";
  const resolvedSrc =
    !cleanSrc || failedSrc === cleanSrc
      ? fallbackLabel
        ? buildFallbackCraftSvg(fallbackLabel)
        : FALLBACK_CRAFT_SVG
      : cleanSrc;

  return (
    <Image
      {...rest}
      src={resolvedSrc}
      alt={alt}
      loading={lowData ? "lazy" : rest.loading}
      quality={lowData ? 60 : rest.quality}
      className={`${className} ${
        lowData ? "contrast-[0.98]" : ""
      }`.trim()}
      onError={() => {
        if (cleanSrc && failedSrc !== cleanSrc) {
          setFailedSrc(cleanSrc);
        }
      }}
    />
  );
}
