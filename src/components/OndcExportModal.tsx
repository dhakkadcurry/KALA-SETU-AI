"use client";

import React, { useState } from "react";
import { Check, Code2, Copy, Download, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface OndcExportModalProps {
  open: boolean;
  onClose: () => void;
  payload: Record<string, unknown>;
  productId: string;
}

export default function OndcExportModal({
  open,
  onClose,
  payload,
  productId,
}: OndcExportModalProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const formattedJson = JSON.stringify(payload, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleDownload = () => {
    const blob = new Blob([formattedJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ondc-catalog-${productId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.ondcModal.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#e2c48d]/30 bg-[#1c1a18] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f08046]/20 text-[#f08046]">
              <Code2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#faf7f2]">
                {t.ondcModal.title}
              </h3>
              <p className="text-xs text-[#faf7f2]/65">
                {t.ondcModal.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#faf7f2]/75 hover:bg-white/10 hover:text-[#faf7f2]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-[#11100f] p-4">
          <pre className="font-mono text-xs leading-relaxed text-[#e2c48d] whitespace-pre-wrap break-words">
            {formattedJson}
          </pre>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 bg-[#1c1a18] px-5 py-4">
          <button
            type="button"
            onClick={handleDownload}
            className="min-h-[48px] rounded-xl border border-[#e2c48d]/30 px-4 py-2 text-xs font-semibold text-[#faf7f2] hover:bg-white/5 flex items-center gap-2"
          >
            <Download className="h-4 w-4 text-[#e2c48d]" />
            {t.ondcModal.downloadBtn}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[48px] rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-5 py-2 text-xs font-bold text-[#141312] hover:opacity-95 flex items-center gap-2"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                {t.ondcModal.copiedBtn}
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                {t.ondcModal.copyBtn}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
