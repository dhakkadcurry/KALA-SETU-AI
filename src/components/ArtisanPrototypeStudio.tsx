"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  AudioLines,
  BadgeCheck,
  Camera,
  CheckCircle2,
  Code2,
  ExternalLink,
  ImagePlus,
  Loader2,
  Lock,
  MessageCircle,
  Mic,
  Phone,
  QrCode,
  RefreshCw,
  Scissors,
  Share2,
  ShieldCheck,
  Sparkles,
  Square,
  Store,
  Tag,
  Trash2,
  Upload,
  Wand2,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SEEDED_SHOP_STORES } from "@/data/sample_shops";
import {
  pushFlashToast,
  removeSellerStoreAndAccount,
  updateStoreItemOverride,
  useSellerProfile,
} from "@/lib/authStore";
import {
  saveArtisanContact,
  useLowDataMode,
  useSavedArtisanContact,
} from "@/lib/preferences";
import { buildOndcCatalogPayload, formatInr } from "@/lib/pricing";
import { SAMPLE_CRAFT_PRESETS } from "@/lib/samplePresets";
import { persistStorefront, publishToKalaSetuShops } from "@/lib/storefront";
import {
  buildStudioBackdrops,
  compressImageToDataUrl,
} from "@/lib/studioPhoto";
import {
  GeneratedListing,
  ShopListing,
  SUPPORTED_LANGUAGES,
} from "@/lib/types";
import BeforeAfterSlider from "./BeforeAfterSlider";
import CraftImage from "./CraftImage";
import FairPriceCard from "./FairPriceCard";
import { FairPricingTransparencyCard } from "./FairPricingTransparencyCard";
import OndcExportModal from "./OndcExportModal";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

interface ArtisanPrototypeStudioProps {
  onPublishedToShops: (shop: ShopListing) => void;
  onGoToShops: () => void;
  onSellerRemoved?: () => void;
}

export default function ArtisanPrototypeStudio({
  onPublishedToShops,
  onGoToShops,
  onSellerRemoved,
}: ArtisanPrototypeStudioProps) {
  const router = useRouter();
  const { language, setLanguage, langMeta, t } = useLanguage();
  const [lowDataMode] = useLowDataMode();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Input states
  const [activeSampleId, setActiveSampleId] = useState<string | null>(
    SAMPLE_CRAFT_PRESETS[0].id
  );
  const [rawDataUrl, setRawDataUrl] = useState<string>(
    SAMPLE_CRAFT_PRESETS[0].imagePath
  );
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [compressionMeta, setCompressionMeta] = useState<{
    kind: "sample" | "compressed" | "ready";
    fromKb?: number;
    toKb?: number;
  }>({ kind: "sample" });
  const [customTextNote, setCustomTextNote] = useState<string | null>(null);
  const seller = useSellerProfile();
  const [customArtisanName, setCustomArtisanName] = useState<string | null>(
    null
  );
  const artisanName =
    customArtisanName !== null
      ? customArtisanName
      : seller
      ? `${seller.storeName} (${seller.fullName})`
      : SAMPLE_CRAFT_PRESETS[0].artisanName;
  const savedContact = useSavedArtisanContact();
  const [customPhone, setCustomPhone] = useState<string | null>(null);
  const [customUpiId, setCustomUpiId] = useState<string | null>(null);
  const artisanPhone =
    customPhone !== null
      ? customPhone
      : seller?.phone || savedContact.phone || "9876543210";
  const artisanUpiId =
    customUpiId !== null
      ? customUpiId
      : seller?.upiId || savedContact.upiId || "";
  const [useLocalAiCutout, setUseLocalAiCutout] = useState<boolean>(false);

  const activeSamplePreset = SAMPLE_CRAFT_PRESETS.find(
    (s) => s.id === activeSampleId
  );
  const textNote =
    customTextNote !== null
      ? customTextNote
      : activeSamplePreset?.transcripts[language] ?? "";

  // Voice recording & SpeechRecognition states
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioPreviewUrl, setAudioPreviewUrl] = useState<string | null>(null);
  const [speechActive, setSpeechActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const speechRecognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Generation & output states
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressStage, setProgressStage] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [listing, setListing] = useState<GeneratedListing | null>(null);
  const [activeListingTabOverride, setActiveListingTabOverride] = useState<
    "en" | "hi" | "regional" | null
  >(null);
  const activeListingTab: "en" | "hi" | "regional" =
    activeListingTabOverride ??
    (language === "hi" ? "hi" : language === "en" ? "en" : "regional");
  const [ondcModalOpen, setOndcModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [publishedShopId, setPublishedShopId] = useState<string | null>(null);
  const [isPublishingShop, setIsPublishingShop] = useState(false);
  const [sellerGateOpen, setSellerGateOpen] = useState(false);
  const [confirmRemoveSellerOpen, setConfirmRemoveSellerOpen] = useState(false);

  const matchedSeededStore = seller
    ? SEEDED_SHOP_STORES.find((st) => st.id === seller.id)
    : undefined;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (speechRecognitionRef.current) {
        try {
          speechRecognitionRef.current.stop();
        } catch {
          // Ignore stop errors on unmount
        }
      }
      if (audioPreviewUrl) URL.revokeObjectURL(audioPreviewUrl);
    };
  }, [audioPreviewUrl]);

  const handleSelectSample = (sampleId: string) => {
    const preset = SAMPLE_CRAFT_PRESETS.find((s) => s.id === sampleId);
    if (!preset) return;
    setActiveSampleId(preset.id);
    setUploadedFile(null);
    setRawDataUrl(preset.imagePath);
    setCompressionMeta({ kind: "sample" });
    setCustomTextNote(null);
    setCustomArtisanName(seller ? null : preset.artisanName);
    setErrorMessage(null);
    if (audioPreviewUrl) {
      URL.revokeObjectURL(audioPreviewUrl);
      setAudioPreviewUrl(null);
    }
    setAudioBlob(null);
  };

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrorMessage(t.studio.errorInvalidFile);
      return;
    }
    setErrorMessage(null);
    setActiveSampleId(null);

    try {
      const originalKb = Math.max(1, Math.round(file.size / 1024));
      const { file: compressedFile, dataUrl } = await compressImageToDataUrl(
        file,
        1024,
        0.84
      );
      const compressedKb = Math.max(1, Math.round(compressedFile.size / 1024));
      setUploadedFile(compressedFile);
      setRawDataUrl(dataUrl);
      setCompressionMeta(
        originalKb > compressedKb
          ? { kind: "compressed", fromKb: originalKb, toKb: compressedKb }
          : { kind: "ready", toKb: compressedKb }
      );
      // Automatically turn on free browser AI cutout for custom uploads unless Low-Data is active
      if (!lowDataMode) {
        setUseLocalAiCutout(true);
      }
      if (
        !seller &&
        SAMPLE_CRAFT_PRESETS.some((s) => s.artisanName === artisanName)
      ) {
        setCustomArtisanName("");
      }
      if (
        SAMPLE_CRAFT_PRESETS.some(
          (s) => s.transcripts[language] === textNote
        )
      ) {
        setCustomTextNote("");
      }
    } catch {
      setErrorMessage(t.studio.errorReadImage);
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (speechRecognitionRef.current) {
      try {
        speechRecognitionRef.current.stop();
      } catch {
        // Ignore already-stopped recognition
      }
      speechRecognitionRef.current = null;
    }
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
    setSpeechActive(false);
    setIsRecording(false);
  };

  const startRecording = async () => {
    setMicError(null);
    const win =
      typeof window !== "undefined"
        ? (window as unknown as {
            SpeechRecognition?: SpeechRecognitionCtor;
            webkitSpeechRecognition?: SpeechRecognitionCtor;
          })
        : null;
    const SpeechCtor =
      win?.SpeechRecognition ?? win?.webkitSpeechRecognition ?? null;

    if (SpeechCtor) {
      try {
        const recognition = new SpeechCtor();
        recognition.lang = langMeta.speechLang;
        recognition.continuous = true;
        recognition.interimResults = true;
        const baseText = customTextNote ?? "";

        recognition.onresult = (event) => {
          let finalChunk = "";
          let interimChunk = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const phrase = event.results[i][0]?.transcript ?? "";
            if (event.results[i].isFinal) {
              finalChunk += phrase + " ";
            } else {
              interimChunk += phrase;
            }
          }
          const combined = [baseText, finalChunk.trim(), interimChunk.trim()]
            .filter(Boolean)
            .join(" ")
            .trim();
          if (combined) {
            setCustomTextNote(combined);
          }
        };

        recognition.onerror = () => {
          setSpeechActive(false);
          setMicError(t.studio.speechLiveFallback);
        };

        recognition.onend = () => {
          setSpeechActive(false);
          setIsRecording(false);
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
        };

        speechRecognitionRef.current = recognition;
        recognition.start();
        setSpeechActive(true);
        setIsRecording(true);
        setRecordingSeconds(0);
        timerRef.current = setInterval(() => {
          setRecordingSeconds((prev) => {
            if (prev >= 29) {
              stopRecording();
              return 30;
            }
            return prev + 1;
          });
        }, 1000);
        return;
      } catch {
        setSpeechActive(false);
      }
    }

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      setMicError(t.studio.micUnavailable);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredMime = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
        "audio/ogg",
      ].find((m) => MediaRecorder.isTypeSupported(m));

      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        setAudioBlob(blob);
        if (audioPreviewUrl) URL.revokeObjectURL(audioPreviewUrl);
        setAudioPreviewUrl(URL.createObjectURL(blob));
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);

      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => {
          if (prev >= 29) {
            stopRecording();
            return 30;
          }
          return prev + 1;
        });
      }, 1000);
    } catch {
      setMicError(t.studio.micDenied);
    }
  };

  const clearRecording = () => {
    if (audioPreviewUrl) URL.revokeObjectURL(audioPreviewUrl);
    setAudioPreviewUrl(null);
    setAudioBlob(null);
    setRecordingSeconds(0);
  };

  const handleGenerate = async (overrides?: {
    sampleId?: string | null;
    rawDataUrl?: string;
    uploadedFile?: File | null;
    textNote?: string;
    artisanName?: string;
  }) => {
    const effectiveSampleId =
      overrides?.sampleId !== undefined ? overrides.sampleId : activeSampleId;
    const effectiveRawDataUrl = overrides?.rawDataUrl ?? rawDataUrl;
    const effectiveUploadedFile =
      overrides?.uploadedFile !== undefined
        ? overrides.uploadedFile
        : uploadedFile;
    const effectiveTextNote = overrides?.textNote ?? textNote;
    const effectiveArtisanName = overrides?.artisanName ?? artisanName;

    if (!effectiveRawDataUrl) {
      setErrorMessage(t.studio.errorNoPhoto);
      return;
    }

    saveArtisanContact(artisanPhone.trim(), artisanUpiId.trim());
    setErrorMessage(null);
    setIsGenerating(true);
    setProgressStage(0);
    setPublishedShopId(null);

    const stageTimer1 = setTimeout(() => setProgressStage(1), 650);
    const stageTimer2 = setTimeout(() => setProgressStage(2), 1350);

    try {
      const formData = new FormData();
      if (effectiveUploadedFile) {
        formData.append("image", effectiveUploadedFile);
      } else if (effectiveSampleId) {
        formData.append("sampleId", effectiveSampleId);
      }

      if (audioBlob) {
        const ext = audioBlob.type.includes("mp4") ? "m4a" : "webm";
        formData.append(
          "audio",
          new File([audioBlob], `voice-note.${ext}`, { type: audioBlob.type })
        );
      }

      formData.append("language", language);
      formData.append("textNote", effectiveTextNote);
      if (effectiveArtisanName.trim()) {
        formData.append("artisanName", effectiveArtisanName.trim());
      }
      if (artisanPhone.trim()) {
        formData.append("artisanPhone", artisanPhone.trim());
      }
      if (artisanUpiId.trim()) {
        formData.append("artisanUpiId", artisanUpiId.trim());
      }

      const photoForm = new FormData();
      if (effectiveUploadedFile) {
        photoForm.append("image", effectiveUploadedFile);
      } else if (effectiveSampleId) {
        photoForm.append("sampleId", effectiveSampleId);
      }

      const [listingRes, enhanceRes] = await Promise.all([
        fetch("/api/generate-listing", {
          method: "POST",
          body: formData,
        }),
        fetch("/api/enhance-photo", {
          method: "POST",
          body: photoForm,
        }),
      ]);

      if (!listingRes.ok) {
        throw new Error("Listing generation failed");
      }

      const listingData = (await listingRes.json()) as {
        listing: GeneratedListing;
      };
      const enhanceData = enhanceRes.ok
        ? ((await enhanceRes.json()) as {
            mode: "removebg" | "studio-fallback";
            transparentPngDataUrl: string | null;
          })
        : { mode: "studio-fallback" as const, transparentPngDataUrl: null };

      const studioBackdrops = await buildStudioBackdrops({
        rawDataUrl: effectiveRawDataUrl,
        transparentCutoutDataUrl: enhanceData.transparentPngDataUrl,
        enableLocalAiCutout:
          !overrides?.sampleId && !lowDataMode && useLocalAiCutout,
      });

      const resolvedMode =
        enhanceData.mode === "removebg"
          ? "removebg"
          : studioBackdrops.usedLocalAiCutout
          ? "local-ai-cutout"
          : "studio-fallback";

      const samplePresetMatch = SAMPLE_CRAFT_PRESETS.find(
        (s) => s.id === effectiveSampleId
      );

      const finalListing: GeneratedListing = {
        ...listingData.listing,
        sellerId: seller?.id,
        careInstructions:
          listingData.listing.careInstructions ??
          samplePresetMatch?.careInstructions ??
          "Wipe or clean gently with a soft dry cloth. Store in a cool, dry place away from direct moisture.",
        careInstructionsByLanguage:
          listingData.listing.careInstructionsByLanguage ??
          samplePresetMatch?.careInstructionsByLanguage,
        giTagEligible:
          listingData.listing.giTagEligible ??
          samplePresetMatch?.giTagEligible ??
          true,
        giTagLabel:
          listingData.listing.giTagLabel ??
          samplePresetMatch?.giTagLabel ??
          `GI-Tag Cluster · ${listingData.listing.cluster.split(",")[0]}`,
        giTagLabelByLanguage:
          listingData.listing.giTagLabelByLanguage ??
          samplePresetMatch?.giTagLabelByLanguage,
        aiReview: listingData.listing.aiReview,
        aiReviewByLanguage: listingData.listing.aiReviewByLanguage,
        voiceSummaryByLanguage: listingData.listing.voiceSummaryByLanguage,
        craftTechnique:
          listingData.listing.craftTechnique ??
          samplePresetMatch?.craftTechnique ??
          `${listingData.listing.category} Handcraft`,
        photos: {
          rawDataUrl: effectiveRawDataUrl,
          whiteCatalogDataUrl: studioBackdrops.whiteCatalogDataUrl,
          warmStudioDataUrl: studioBackdrops.warmStudioDataUrl,
          linenStudioDataUrl: studioBackdrops.linenStudioDataUrl,
          daylightStudioDataUrl: studioBackdrops.daylightStudioDataUrl,
          enhancementMode: resolvedMode,
        },
      };

      finalListing.ondcPayload = buildOndcCatalogPayload(finalListing);
      const saved = await persistStorefront(finalListing);

      setListing(saved.listing);
      setActiveListingTabOverride(null);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 150);
    } catch (err) {
      console.error(err);
      setErrorMessage(t.studio.errorGenerate);
    } finally {
      clearTimeout(stageTimer1);
      clearTimeout(stageTimer2);
      setIsGenerating(false);
    }
  };

  const handleOneClickKutchiShawlDemo = () => {
    const kutchi =
      SAMPLE_CRAFT_PRESETS.find((s) => s.id === "sample-kutchi-shawl") ??
      SAMPLE_CRAFT_PRESETS[0];
    setActiveSampleId(kutchi.id);
    setUploadedFile(null);
    setRawDataUrl(kutchi.imagePath);
    setCompressionMeta({ kind: "sample" });
    setCustomTextNote(kutchi.transcripts[language]);
    setCustomArtisanName(seller ? null : kutchi.artisanName);
    setErrorMessage(null);
    void handleGenerate({
      sampleId: kutchi.id,
      rawDataUrl: kutchi.imagePath,
      uploadedFile: null,
      textNote: kutchi.transcripts[language],
      artisanName: seller
        ? `${seller.storeName} (${seller.fullName})`
        : kutchi.artisanName,
    });
  };

  const handleAdjustPricing = (next: {
    laborHours: number;
    askingPrice?: number;
  }) => {
    if (!listing) return;
    const newLaborValue = Math.round(
      next.laborHours * listing.pricing.fairHourlyRate
    );
    const newRecommendedFloor = Math.max(
      Math.round((listing.pricing.materialCost + newLaborValue) / 10) * 10,
      Math.round((listing.pricing.localFairPrice * 1.35) / 10) * 10
    );
    const newUrbanBenchmark = Math.max(
      listing.pricing.urbanBenchmark,
      Math.round((newRecommendedFloor * 1.2) / 10) * 10
    );
    const newUplift = Math.max(
      10,
      Math.round(
        ((newRecommendedFloor - listing.pricing.localFairPrice) /
          Math.max(listing.pricing.localFairPrice, 1)) *
          100
      )
    );

    const updated: GeneratedListing = {
      ...listing,
      estimatedLaborHours: next.laborHours,
      customAskingPrice: next.askingPrice,
      pricing: {
        ...listing.pricing,
        fairLaborValue: newLaborValue,
        recommendedFloor: newRecommendedFloor,
        urbanBenchmark: newUrbanBenchmark,
        upliftPercent: newUplift,
      },
    };
    updated.ondcPayload = buildOndcCatalogPayload({
      ...updated,
      pricing: {
        ...updated.pricing,
        recommendedFloor: next.askingPrice ?? updated.pricing.recommendedFloor,
      },
    });
    setListing(updated);
    void persistStorefront(updated);
    if (seller && publishedShopId === updated.id) {
      updateStoreItemOverride(updated.id, {
        customPrice: next.askingPrice ?? updated.pricing.recommendedFloor,
      });
      void publishToKalaSetuShops({
        ...updated,
        sellerId: seller.id,
        artisanName: seller.storeName,
        artisanPhone: seller.phone,
        artisanUpiId: seller.upiId,
      });
    }
  };

  const handlePublishToShops = async () => {
    if (!listing) return;
    if (!seller) {
      setSellerGateOpen(true);
      return;
    }
    setIsPublishingShop(true);
    try {
      const effectiveListing: GeneratedListing = {
        ...listing,
        sellerId: seller.id,
        artisanName: seller.storeName,
        artisanPhone: seller.phone,
        artisanUpiId: seller.upiId,
      };
      if (typeof listing.customAskingPrice === "number") {
        updateStoreItemOverride(listing.id, {
          customPrice: listing.customAskingPrice,
        });
      }
      const shopItem = await publishToKalaSetuShops(effectiveListing);
      setPublishedShopId(shopItem.id);
      onPublishedToShops(shopItem);
    } finally {
      setIsPublishingShop(false);
    }
  };

  const getStoreUrl = (id: string) => {
    if (typeof window === "undefined") return `/store/${id}`;
    return `${window.location.origin}/store/${id}`;
  };

  const handleCopyStoreUrl = async () => {
    if (!listing) return;
    try {
      await navigator.clipboard.writeText(getStoreUrl(listing.id));
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleShareWhatsapp = () => {
    if (!listing) return;
    const storeUrl = getStoreUrl(listing.id);
    const activePrice =
      listing.customAskingPrice ?? listing.pricing.recommendedFloor;
    const msg = [
      `✨ *${listing.productTitle}*`,
      `🏺 *Cluster:* ${listing.cluster}`,
      `💰 *Fair-Trade Price:* ${formatInr(activePrice)}`,
      `📖 ${listing.craftStory}`,
      `🛍️ *Storefront:* ${storeUrl}`,
    ].join("\n\n");

    window.open(
      `https://wa.me/?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const compressionBadgeText =
    compressionMeta.kind === "sample"
      ? t.studio.badgeSampleReady
      : compressionMeta.kind === "compressed"
      ? `${compressionMeta.fromKb} KB → ${compressionMeta.toKb} KB · ${t.studio.badgeRuralCompressed}`
      : `${compressionMeta.toKb ?? 0} KB · ${t.studio.badgeImageReady}`;

  const defaultGuestStore = SEEDED_SHOP_STORES[0];
  const defaultGuestLoc = defaultGuestStore?.localizedShop?.[language];
  const publishingContextLabel = seller
    ? `${t.studio.publishingAsPrefix} ${seller.storeName}${
        seller.location ? ` (${seller.location})` : ""
      }`
    : `${t.studio.previewPublishingPrefix} ${
        defaultGuestLoc?.shopName ?? defaultGuestStore?.shopName ?? "Kutch Loom Collective"
      } (${
        defaultGuestLoc?.villageState ?? defaultGuestStore?.villageState ?? "Bhuj, Gujarat"
      })`;

  return (
    <section
      id="prototype-studio"
      className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12"
    >
      {/* Calm Guided Studio Header + Active Publishing Context + 1-Click Demo Insurance */}
      <div className="mb-7 flex flex-col gap-4 rounded-3xl border border-[#e2c48d]/25 bg-[#1c1a18]/85 p-5 sm:p-6 backdrop-blur-md shadow-xl lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c48d]/35 bg-[#141312]/90 px-3 py-1 text-[11px] font-semibold text-[#e2c48d]">
              <Wand2 className="h-3.5 w-3.5 text-[#f08046]" />
              {t.studio.eyebrow}
            </span>
            <span
              data-testid="studio-publishing-context"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300"
            >
              <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
              <span>
                {publishingContextLabel} · {t.studio.shgVerifiedBadge}
              </span>
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#faf7f2]">
            {t.studio.headlineStart}{" "}
            <span className="text-[#f08046]">{t.studio.headlineHighlight}</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#faf7f2]/75 max-w-2xl">
            {t.studio.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={isGenerating}
            data-testid="try-sample-kutchi-shawl-btn"
            onClick={handleOneClickKutchiShawlDemo}
            className="min-h-[48px] rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#141312] shadow-[0_8px_28px_rgba(240,128,70,0.3)] hover:brightness-105 disabled:opacity-70 inline-flex items-center gap-2 cursor-pointer"
          >
            {isGenerating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            <span>{t.studio.tryKutchiShawlBtn}</span>
          </button>
        </div>
      </div>

      {/* Main Studio Shell */}
      <div className="rounded-3xl border border-[#e2c48d]/20 bg-[#1c1a18]/80 p-5 sm:p-8 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
        {seller && (
          <div className="mb-6 rounded-2xl border border-[#f08046]/40 bg-gradient-to-r from-[#f08046]/15 via-[#141312]/90 to-[#e2c48d]/15 px-4 py-3 text-xs space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Store className="h-4 w-4 text-[#f08046]" />
                <span className="font-bold text-[#faf7f2]">
                  {seller.storeName}
                </span>
                <span className="text-[#faf7f2]/70">
                  · {seller.workPieceName}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-[#e2c48d]/35 bg-[#1c1a18] px-2.5 py-0.5 text-[11px] font-mono text-[#e2c48d]">
                  {t.sliders.aadhaarVerifiedBadge}: {seller.aadhaarMasked}
                </span>
                <Link
                  href="/login?tab=register-seller"
                  className="text-[11px] font-semibold text-[#f08046] hover:underline"
                >
                  {t.nav.editProfile}
                </Link>
              </div>
            </div>

            {matchedSeededStore && (
              <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-2">
                <span className="text-[11px] font-semibold text-[#e2c48d]">
                  {t.sliders.workPiecesLabel}:
                </span>
                {matchedSeededStore.artworks.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      setActiveSampleId(null);
                      setUploadedFile(null);
                      setRawDataUrl(
                        art.photos?.warmStudioDataUrl ||
                          "/samples/terracotta-diya.jpg"
                      );
                      setCompressionMeta({ kind: "sample" });
                      setCustomTextNote(art.craftStory);
                    }}
                    className="rounded-lg border border-white/15 bg-[#141312]/80 px-2.5 py-1 text-[11px] font-medium text-[#faf7f2]/85 hover:border-[#f08046]"
                  >
                    {art.localizedMeta?.[language]?.title ?? art.productTitle}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        {/* Top Bar: Sample Craft Quick-Fills + Artisan Language Selector */}
        <div className="flex flex-col gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#e2c48d]">
              {t.studio.sampleTitle}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {SAMPLE_CRAFT_PRESETS.map((preset) => {
                const active = activeSampleId === preset.id;
                const localizedSample =
                  t.studio.samples[
                    preset.id as keyof typeof t.studio.samples
                  ];
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectSample(preset.id)}
                    className={`min-h-[48px] rounded-xl px-4 py-2 text-left transition-all border ${
                      active
                        ? "border-[#f08046] bg-[#f08046]/20 text-[#faf7f2] shadow-[0_0_20px_rgba(240,128,70,0.2)]"
                        : "border-white/15 bg-[#141312]/70 text-[#faf7f2]/80 hover:border-[#e2c48d]/40 hover:text-[#faf7f2]"
                    }`}
                  >
                    <div className="text-xs font-bold">
                      {localizedSample?.label ?? preset.label}
                    </div>
                    <div className="text-[11px] text-[#faf7f2]/60">
                      {localizedSample?.subtitle ?? preset.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#e2c48d]">
              {t.studio.artisanLangTitle}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUPPORTED_LANGUAGES.map((lang) => {
                const active = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLanguage(lang.code)}
                    className={`min-h-[44px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-all border ${
                      active
                        ? "border-[#e2c48d] bg-[#e2c48d] text-[#141312]"
                        : "border-white/15 bg-[#141312]/70 text-[#faf7f2]/80 hover:border-[#e2c48d]/40"
                    }`}
                  >
                    {lang.nativeLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Snap & Speak Input Grid */}
        <div className="mt-7 grid gap-6 lg:grid-cols-12">
          {/* Left: Photo Capture / Upload Dropzone */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-sm font-semibold text-[#faf7f2] flex items-center gap-2">
                <Camera className="h-4 w-4 text-[#f08046]" />
                {t.studio.step1Title}
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#e2c48d]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#e2c48d]">
                  {compressionBadgeText}
                </span>
                {lowDataMode && (
                  <span
                    data-testid="studio-low-data-pill"
                    className="rounded-full border border-[#f08046]/40 bg-[#f08046]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#f08046]"
                  >
                    {t.shops.lowDataActivePill}
                  </span>
                )}
              </div>
            </div>

            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files?.[0];
                void handleFileChange(file);
              }}
              className="group relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#e2c48d]/30 bg-[#141312]/80 transition-colors hover:border-[#f08046]/70"
            >
              {rawDataUrl ? (
                <>
                  <CraftImage
                    src={rawDataUrl}
                    alt="Selected craft preview"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    lowData={lowDataMode}
                    fallbackLabel={activeSamplePreset?.label}
                    className="object-cover"
                  />
                  <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2 rounded-xl bg-[#141312]/85 p-2.5 backdrop-blur-md border border-white/10">
                    <span className="truncate text-xs text-[#faf7f2]/85">
                      {activeSamplePreset
                        ? t.studio.samples[
                            activeSamplePreset.id as keyof typeof t.studio.samples
                          ]?.label ?? activeSamplePreset.label
                        : uploadedFile?.name ?? "Uploaded craft"}
                    </span>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="min-h-[38px] shrink-0 rounded-lg bg-[#f08046] px-3 text-xs font-bold text-[#141312] hover:opacity-90 flex items-center gap-1.5"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      {t.studio.changePhoto}
                    </button>
                  </div>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-3 p-6 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f08046]/15 text-[#f08046]">
                    <ImagePlus className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#faf7f2]">
                      {t.studio.uploadTap}
                    </p>
                    <p className="mt-1 text-xs text-[#faf7f2]/60">
                      {t.studio.uploadSub}
                    </p>
                  </div>
                </button>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => void handleFileChange(e.target.files?.[0])}
                className="sr-only"
              />
            </div>

            {/* Zero-Key In-Browser Cutout Toggle */}
            <label className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#141312]/70 px-3.5 py-2.5 cursor-pointer">
              <span className="flex items-center gap-2 text-xs text-[#faf7f2]/80">
                <Scissors className="h-3.5 w-3.5 text-[#f08046]" />
                {t.studio.localCutoutToggle}
              </span>
              <input
                type="checkbox"
                checked={!lowDataMode && useLocalAiCutout}
                disabled={lowDataMode}
                onChange={(e) => setUseLocalAiCutout(e.target.checked)}
                className="h-4 w-4 accent-[#f08046]"
              />
            </label>
          </div>

          {/* Right: Voice Note Recorder + Optional Text/Contact Inputs + CTA */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <label className="text-sm font-semibold text-[#faf7f2] flex items-center gap-2">
                  <AudioLines className="h-4 w-4 text-[#f08046]" />
                  {t.studio.step2Title} ({langMeta.nativeLabel})
                </label>
                <span className="font-mono text-xs text-[#e2c48d]">
                  {t.studio.voiceNoteLength}
                </span>
              </div>

              <div className="rounded-2xl border border-[#e2c48d]/20 bg-[#141312]/80 p-5 flex flex-col sm:flex-row items-center gap-5">
                <button
                  type="button"
                  data-testid="studio-voice-mic-btn"
                  onClick={isRecording ? stopRecording : startRecording}
                  aria-label={
                    isRecording
                      ? "Stop voice recording"
                      : "Start voice recording"
                  }
                  className={`relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full transition-all shadow-xl ${
                    isRecording
                      ? "bg-[#f08046] text-[#141312] ring-4 ring-[#f08046]/35 animate-pulse"
                      : "bg-gradient-to-br from-[#f08046] to-[#e2c48d] text-[#141312] hover:scale-105"
                  }`}
                >
                  {isRecording ? (
                    <Square className="h-7 w-7 fill-current" />
                  ) : (
                    <Mic className="h-8 w-8" />
                  )}
                </button>

                <div className="flex-1 text-center sm:text-left space-y-2 w-full">
                  {isRecording ? (
                    <>
                      <div className="flex items-center justify-center sm:justify-start gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#f08046] animate-ping" />
                        <span className="text-sm font-bold text-[#f08046]">
                          {t.studio.recordingPrefix} 00:
                          {String(recordingSeconds).padStart(2, "0")} / 00:30
                        </span>
                      </div>
                      <p className="text-xs text-[#faf7f2]/70">
                        {speechActive
                          ? t.studio.speechListeningLive
                          : t.studio.recordingHint}
                      </p>
                    </>
                  ) : audioPreviewUrl ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#e2c48d] flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 text-[#f08046]" />
                          {t.studio.voiceRecordedPrefix} ({recordingSeconds}s)
                        </span>
                        <button
                          type="button"
                          onClick={clearRecording}
                          className="text-xs text-[#faf7f2]/65 hover:text-[#f08046] flex items-center gap-1"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          {t.studio.deleteAudio}
                        </button>
                      </div>
                      <audio
                        controls
                        src={audioPreviewUrl}
                        className="h-10 w-full"
                      />
                    </div>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-[#faf7f2]">
                        {t.studio.tapMicPrefix} ({langMeta.nativeLabel})
                      </p>
                      <p className="text-xs text-[#faf7f2]/65">
                        {t.studio.voiceExample}
                      </p>
                    </>
                  )}
                  {micError && (
                    <p className="text-xs text-[#f08046]">{micError}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-3">
                <div>
                  <label
                    htmlFor="artisan-text-note"
                    className="mb-1.5 block text-xs font-medium text-[#faf7f2]/70"
                  >
                    {t.studio.textNoteLabel}
                  </label>
                  <textarea
                    id="artisan-text-note"
                    rows={3}
                    value={textNote}
                    onChange={(e) => setCustomTextNote(e.target.value)}
                    placeholder={t.studio.textNotePlaceholder}
                    className="w-full rounded-xl border border-white/15 bg-[#141312]/70 px-3.5 py-2.5 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="artisan-name-input"
                    className="mb-1.5 block text-xs font-medium text-[#faf7f2]/70"
                  >
                    {t.studio.artisanNameLabel}
                  </label>
                  <input
                    id="artisan-name-input"
                    type="text"
                    value={artisanName}
                    onChange={(e) => setCustomArtisanName(e.target.value)}
                    placeholder={t.studio.artisanNamePlaceholder}
                    className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/70 px-3.5 py-2 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                  />
                </div>

                {/* Artisan WhatsApp & UPI ID row */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="artisan-phone-input"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#faf7f2]/70"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#f08046]" />
                      {t.studio.whatsappLabel}
                    </label>
                    <input
                      id="artisan-phone-input"
                      type="tel"
                      value={artisanPhone}
                      onChange={(e) => setCustomPhone(e.target.value)}
                      placeholder={t.studio.whatsappPlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/70 px-3.5 py-2 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="artisan-upi-input"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#faf7f2]/70"
                    >
                      <QrCode className="h-3.5 w-3.5 text-[#e2c48d]" />
                      {t.studio.upiLabel}
                    </label>
                    <input
                      id="artisan-upi-input"
                      type="text"
                      value={artisanUpiId}
                      onChange={(e) => setCustomUpiId(e.target.value)}
                      placeholder={t.studio.upiPlaceholder}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#141312]/70 px-3.5 py-2 text-sm text-[#faf7f2] placeholder:text-[#faf7f2]/35 focus:border-[#f08046] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {errorMessage && (
              <div className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                {errorMessage}
              </div>
            )}

            <div className="space-y-3 pt-1">
              <button
                type="button"
                disabled={isGenerating}
                onClick={() => void handleGenerate()}
                className="min-h-[56px] w-full rounded-2xl bg-gradient-to-r from-[#f08046] via-[#f4965b] to-[#e2c48d] px-6 py-4 text-base font-bold text-[#141312] shadow-[0_12px_36px_rgba(240,128,70,0.35)] transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-70 flex items-center justify-center gap-2.5"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    {t.studio.progressStages[progressStage]}
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    {t.studio.ctaGenerate}
                  </>
                )}
              </button>

              {isGenerating && (
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {t.studio.progressStages.map((stageLabel, idx) => {
                    const done = idx < progressStage;
                    const current = idx === progressStage;
                    return (
                      <div
                        key={stageLabel}
                        className={`rounded-lg border px-2.5 py-2 text-[11px] transition-all ${
                          current
                            ? "border-[#f08046]/60 bg-[#f08046]/15 text-[#faf7f2]"
                            : done
                            ? "border-[#e2c48d]/40 bg-[#e2c48d]/10 text-[#e2c48d]"
                            : "border-white/10 bg-[#141312]/50 text-[#faf7f2]/45"
                        }`}
                      >
                        <div className="font-semibold">0{idx + 1}</div>
                        <div className="truncate">{stageLabel}</div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* GENERATED STUDIO RESULTS */}
        {listing &&
          (() => {
            const activeVoiceScript =
              listing.voiceSummaryByLanguage?.[language] ??
              listing.voiceSummaryScript;
            const activeCareInstructions =
              listing.careInstructionsByLanguage?.[language] ??
              listing.careInstructions;
            const activeGiTagLabel =
              listing.giTagLabelByLanguage?.[language] ??
              listing.giTagLabel ??
              t.studio.giTagEligibleBadge;
            const activeAiReview =
              listing.aiReviewByLanguage?.[language] ?? listing.aiReview;
            const activeSeasonalTip =
              listing.pricing.seasonalDemandTipByLanguage?.[language] ??
              listing.pricing.seasonalDemandTip;
            const activeHeaderTitle =
              listing.translations.byLanguage?.[language]?.title ??
              (language === "hi"
                ? listing.translations.hi.title
                : listing.translations.en.title) ??
              listing.productTitle;

            return (
          <div
            ref={resultsRef}
            className="mt-12 border-t border-[#e2c48d]/20 pt-10 space-y-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c48d]/35 bg-[#e2c48d]/15 px-3 py-1 text-[11px] font-semibold text-[#e2c48d]">
                    <Sparkles className="h-3 w-3 text-[#f08046]" />
                    {listing.mode === "live-gemini"
                      ? t.studio.modeLiveGemini
                      : t.studio.modeDemoGrounded}
                  </span>
                  <span className="rounded-full border border-white/15 bg-[#141312]/70 px-3 py-1 text-[11px] text-[#faf7f2]/75">
                    {t.studio.clusterPrefix}: {listing.cluster}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#faf7f2] pt-1">
                  {activeHeaderTitle}
                </h3>
                {listing.voiceTranscript && (
                  <p className="text-xs text-[#faf7f2]/70">
                    <span className="font-semibold text-[#e2c48d]">
                      {t.studio.voiceHeardLabel}:
                    </span>{" "}
                    &ldquo;{listing.voiceTranscript}&rdquo;
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => void handleGenerate()}
                className="min-h-[44px] rounded-xl border border-white/15 bg-[#141312]/80 px-4 text-xs font-semibold text-[#faf7f2]/85 hover:border-[#e2c48d]/50 flex items-center gap-1.5"
              >
                <RefreshCw className="h-3.5 w-3.5 text-[#f08046]" />
                {t.studio.regenerate}
              </button>
            </div>

            {/* Smart Auto-Tags & GI-Tag Eligibility Strip */}
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#e2c48d]/20 bg-[#141312]/70 px-4 py-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#e2c48d] mr-1">
                <Tag className="h-3.5 w-3.5 text-[#f08046]" />
                {t.studio.smartTagsTitle}:
              </span>
              {listing.giTagEligible !== false && (
                <span
                  data-testid="studio-gi-tag-badge"
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {activeGiTagLabel}
                </span>
              )}
              <span className="rounded-full border border-[#e2c48d]/30 bg-[#1c1a18] px-3 py-1 text-[11px] font-medium text-[#faf7f2]/85">
                {t.studio.clusterTagLabel}: {listing.cluster}
              </span>
              {listing.craftTechnique && (
                <span className="rounded-full border border-[#f08046]/35 bg-[#f08046]/10 px-3 py-1 text-[11px] font-medium text-[#f08046]">
                  {t.studio.techniqueTagLabel}: {listing.craftTechnique}
                </span>
              )}
              {listing.materialsDetected[0] && (
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-[#faf7f2]/80">
                  {t.studio.materialTagLabel}: {listing.materialsDetected[0]}
                </span>
              )}
            </div>

            <div className="grid gap-7 lg:grid-cols-12 items-start">
              <div className="lg:col-span-6">
                {listing.photos && (
                  <BeforeAfterSlider
                    photos={listing.photos}
                    title={activeHeaderTitle}
                  />
                )}
              </div>

              <div className="lg:col-span-6 space-y-5">
                <FairPriceCard
                  pricing={listing.pricing}
                  laborHours={listing.estimatedLaborHours}
                  voiceSummaryScript={activeVoiceScript}
                  seasonalTipOverride={activeSeasonalTip}
                  customAskingPrice={listing.customAskingPrice}
                  onAdjustPricing={handleAdjustPricing}
                />
                <FairPricingTransparencyCard
                  pricing={listing.pricing}
                  estimatedLaborHours={listing.estimatedLaborHours}
                  mode={listing.mode}
                  askingPrice={listing.customAskingPrice}
                  collapsible
                  defaultOpen
                />
                {activeAiReview && (
                  <div
                    data-testid="studio-ai-review-card"
                    className="rounded-2xl border border-[#e2c48d]/30 bg-gradient-to-br from-[#f08046]/12 via-[#141312]/90 to-[#e2c48d]/10 p-4 space-y-2"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e2c48d]">
                      <Sparkles className="h-3.5 w-3.5 text-[#f08046] shrink-0" />
                      <span>{t.shops.aiReviewHeading}</span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#faf7f2]/88">
                      {activeAiReview}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Multilingual Listing Preview */}
            <div className="rounded-2xl border border-[#e2c48d]/20 bg-[#141312]/75 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-[#e2c48d]">
                    {t.studio.listingTitle}
                  </h4>
                  <p className="text-xs text-[#faf7f2]/60">
                    {t.studio.listingSubtitle}
                  </p>
                </div>

                <div className="inline-flex rounded-xl border border-white/15 bg-[#1c1a18] p-1">
                  <button
                    type="button"
                    onClick={() => setActiveListingTabOverride("en")}
                    className={`min-h-[40px] rounded-lg px-3.5 text-xs font-semibold transition-all ${
                      activeListingTab === "en"
                        ? "bg-[#f08046] text-[#141312]"
                        : "text-[#faf7f2]/75 hover:text-[#faf7f2]"
                    }`}
                  >
                    {t.studio.tabEnglish}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveListingTabOverride("hi")}
                    className={`min-h-[40px] rounded-lg px-3.5 text-xs font-semibold transition-all ${
                      activeListingTab === "hi"
                        ? "bg-[#f08046] text-[#141312]"
                        : "text-[#faf7f2]/75 hover:text-[#faf7f2]"
                    }`}
                  >
                    {t.studio.tabHindi}
                  </button>
                  {language !== "en" && language !== "hi" && (
                    <button
                      type="button"
                      onClick={() => setActiveListingTabOverride("regional")}
                      className={`min-h-[40px] rounded-lg px-3.5 text-xs font-semibold transition-all ${
                        activeListingTab === "regional"
                          ? "bg-[#f08046] text-[#141312]"
                          : "text-[#faf7f2]/75 hover:text-[#faf7f2]"
                      }`}
                    >
                      {langMeta.nativeLabel}
                    </button>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#1c1a18]/70 p-4 sm:p-5 space-y-3">
                <h5 className="font-display text-xl font-semibold text-[#faf7f2]">
                  {activeListingTab === "en"
                    ? listing.translations.en.title
                    : activeListingTab === "hi"
                    ? listing.translations.hi.title
                    : listing.translations.byLanguage?.[language]?.title ??
                      listing.translations.regional.title}
                </h5>
                <p className="text-sm leading-relaxed text-[#faf7f2]/85">
                  {activeListingTab === "en"
                    ? listing.translations.en.description
                    : activeListingTab === "hi"
                    ? listing.translations.hi.description
                    : listing.translations.byLanguage?.[language]?.description ??
                      listing.translations.regional.description}
                </p>

                {activeCareInstructions && (
                  <div
                    data-testid="studio-care-instructions"
                    className="rounded-xl border border-[#e2c48d]/20 bg-[#141312]/70 px-3.5 py-2.5 text-xs text-[#faf7f2]/80"
                  >
                    <span className="font-bold text-[#e2c48d]">
                      {t.studio.careInstructionsTitle}:{" "}
                    </span>
                    {activeCareInstructions}
                  </div>
                )}

                <div className="pt-2 flex flex-wrap gap-2">
                  {listing.materialsDetected.map((mat) => (
                    <span
                      key={mat}
                      className="rounded-full border border-[#e2c48d]/30 bg-[#e2c48d]/10 px-3 py-1 text-[11px] font-medium text-[#e2c48d]"
                    >
                      {mat}
                    </span>
                  ))}
                  {listing.seoTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-[#faf7f2]/70"
                    >
                      #{tag.replace(/\s+/g, "")}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* One-Tap Publish Bar */}
            <div className="rounded-2xl border border-[#e2c48d]/30 bg-gradient-to-r from-[#f08046]/15 via-[#1c1a18] to-[#e2c48d]/15 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-display text-lg font-semibold text-[#faf7f2]">
                    {t.studio.publishHeading}
                  </h4>
                  <p className="text-xs text-[#faf7f2]/70">
                    {t.studio.publishSubheading}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyStoreUrl}
                  className="text-xs font-medium text-[#e2c48d] hover:underline flex items-center gap-1.5"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  {copiedLink ? t.studio.copiedLink : t.studio.copyLink}
                </button>
              </div>

              {publishedShopId === listing.id ? (
                <div
                  data-testid="studio-publish-success"
                  className="rounded-2xl border border-emerald-400/45 bg-emerald-500/15 p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                        <CheckCircle2 className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-display text-xl font-bold text-[#faf7f2]">
                          {t.studio.liveSuccessTitle}
                        </h4>
                        <p className="text-xs text-emerald-200/85">
                          {t.studio.liveSuccessSubtitle}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onGoToShops}
                      className="text-xs font-semibold text-[#e2c48d] hover:underline cursor-pointer"
                    >
                      {t.studio.exploreMarketplaceBtn}
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <Link
                      href="/seller/store"
                      data-testid="studio-view-in-store-link"
                      className="min-h-[50px] rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-4 py-3 text-sm font-bold text-[#141312] shadow-lg hover:brightness-105 flex items-center justify-center gap-2"
                    >
                      <Store className="h-4 w-4 shrink-0" />
                      <span>{t.studio.viewInYourStoreBtn}</span>
                    </Link>

                    <button
                      type="button"
                      data-testid="studio-share-whatsapp-success"
                      onClick={handleShareWhatsapp}
                      className="min-h-[50px] rounded-xl border border-[#25D366]/55 bg-[#25D366]/20 px-4 py-3 text-sm font-bold text-[#b8f7cd] hover:bg-[#25D366]/30 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>{t.studio.shareWhatsappBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setOndcModalOpen(true)}
                      className="min-h-[50px] rounded-xl border border-[#e2c48d]/35 bg-[#141312]/80 px-4 py-3 text-sm font-bold text-[#e2c48d] hover:bg-[#e2c48d]/15 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Code2 className="h-4 w-4 shrink-0" />
                      <span>{t.studio.btnExportOndc}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <button
                    type="button"
                    data-testid="studio-publish-btn"
                    disabled={isPublishingShop}
                    onClick={handlePublishToShops}
                    className="min-h-[52px] rounded-xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-4 py-3 text-sm font-bold text-[#141312] shadow-lg hover:brightness-105 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-70"
                  >
                    {isPublishingShop ? (
                      <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                    ) : (
                      <Store className="h-4 w-4 shrink-0" />
                    )}
                    <span className="truncate">
                      {t.studio.publishToMarketplaceBtn}
                    </span>
                  </button>

                  <Link
                    href={`/store/${listing.id}`}
                    className="min-h-[52px] rounded-xl border border-[#f08046]/45 bg-[#f08046]/15 px-4 py-3 text-sm font-bold text-[#faf7f2] hover:bg-[#f08046]/25 flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="h-4 w-4 shrink-0 text-[#f08046]" />
                    <span className="truncate">{t.studio.btnOpenStorefront}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleShareWhatsapp}
                    className="min-h-[52px] rounded-xl border border-[#25D366]/45 bg-[#25D366]/15 px-4 py-3 text-sm font-bold text-[#b8f7cd] hover:bg-[#25D366]/25 flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span className="truncate">{t.studio.btnShareWhatsapp}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOndcModalOpen(true)}
                    className="min-h-[52px] rounded-xl border border-[#e2c48d]/35 bg-[#141312]/80 px-4 py-3 text-sm font-bold text-[#e2c48d] hover:bg-[#e2c48d]/15 flex items-center justify-center gap-2"
                  >
                    <Code2 className="h-4 w-4 shrink-0" />
                    <span className="truncate">{t.studio.btnExportOndc}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
            );
          })()}
      </div>

      {listing?.ondcPayload && (
        <OndcExportModal
          open={ondcModalOpen}
          onClose={() => setOndcModalOpen(false)}
          payload={listing.ondcPayload}
          productId={listing.id}
        />
      )}

      {/* Seller Registration Gate Modal on Publish */}
      {sellerGateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSellerGateOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            data-testid="seller-gate-modal"
            aria-label={t.auth.sellerGateTitle}
            className="relative z-10 w-full max-w-md rounded-3xl border border-[#f08046]/50 bg-[#1c1a18]/95 p-6 sm:p-7 backdrop-blur-xl shadow-2xl space-y-5 text-center"
          >
            <button
              type="button"
              onClick={() => setSellerGateOpen(false)}
              aria-label={t.auth.sellerGateCloseBtn}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#141312] text-[#faf7f2]/75 hover:text-[#faf7f2]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#f08046]/45 bg-[#f08046]/15 text-[#f08046]">
              <Lock className="h-6 w-6" />
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl font-semibold text-[#faf7f2]">
                {t.auth.sellerGateTitle}
              </h3>
              <p className="text-sm text-[#faf7f2]/75">
                {t.auth.sellerGateDesc}
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <Link
                href="/login?tab=register-seller&redirect=%2F%3Ftab%3Dstudio"
                className="min-h-[48px] w-full rounded-2xl bg-gradient-to-r from-[#f08046] to-[#e2c48d] px-5 text-sm font-bold text-[#141312] flex items-center justify-center gap-2 hover:brightness-105"
              >
                <Store className="h-4 w-4" />
                {t.auth.sellerGateRegisterBtn}
              </Link>

              <Link
                href="/login?tab=signin&redirect=%2F%3Ftab%3Dstudio"
                className="min-h-[46px] w-full rounded-2xl border border-[#e2c48d]/35 bg-[#141312] px-5 text-xs font-semibold text-[#e2c48d] flex items-center justify-center gap-2 hover:bg-[#e2c48d]/15"
              >
                <Sparkles className="h-4 w-4 text-[#f08046]" />
                {t.auth.sellerGateSignInBtn}
              </Link>

              <button
                type="button"
                onClick={() => setSellerGateOpen(false)}
                className="w-full py-2 text-xs font-medium text-[#faf7f2]/65 hover:text-[#faf7f2]"
              >
                {t.auth.sellerGateCloseBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Danger Zone: Remove Store & Seller Account (visible when logged in as a Seller) */}
      {seller && (
        <div
          data-testid="seller-danger-zone"
          className="mt-10 rounded-3xl border border-red-400/40 bg-[#231412]/80 p-6 sm:p-7 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-300">
              <AlertTriangle className="h-4 w-4 text-[#f08046]" />
              <span>{t.dangerZone.title}</span>
              <span className="rounded-full border border-red-400/35 bg-[#141312] px-2.5 py-0.5 text-[10px] font-semibold normal-case text-[#e2c48d]">
                {seller.storeName}
              </span>
            </div>
            <p className="text-sm text-[#faf7f2]/75 max-w-2xl">
              {t.dangerZone.sellerSectionDesc}
            </p>
          </div>

          <button
            type="button"
            data-testid="remove-seller-account-btn"
            onClick={() => setConfirmRemoveSellerOpen(true)}
            className="min-h-[46px] shrink-0 rounded-2xl border border-red-400/65 bg-red-500/10 px-5 text-xs sm:text-sm font-bold text-red-200 hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
            {t.dangerZone.removeSellerBtn}
          </button>
        </div>
      )}

      {confirmRemoveSellerOpen && seller && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setConfirmRemoveSellerOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            data-testid="remove-seller-modal"
            aria-label={t.dangerZone.sellerModalTitle}
            className="relative z-10 w-full max-w-md rounded-3xl border border-red-400/45 bg-[#1c1a18]/95 p-6 sm:p-7 backdrop-blur-xl shadow-2xl space-y-5 text-center"
          >
            <button
              type="button"
              onClick={() => setConfirmRemoveSellerOpen(false)}
              aria-label={t.dangerZone.cancelBtn}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#141312] text-[#faf7f2]/75 hover:text-[#faf7f2] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-red-400/45 bg-red-500/15 text-red-300">
              <AlertTriangle className="h-6 w-6" />
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl font-semibold text-[#faf7f2]">
                {t.dangerZone.sellerModalTitle}
              </h3>
              <p className="text-sm leading-relaxed text-[#faf7f2]/80">
                {t.dangerZone.sellerModalDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setConfirmRemoveSellerOpen(false)}
                className="min-h-[46px] rounded-2xl border border-white/15 bg-[#141312] px-4 text-xs sm:text-sm font-semibold text-[#faf7f2]/85 hover:border-[#e2c48d]/45 cursor-pointer"
              >
                {t.dangerZone.cancelBtn}
              </button>
              <button
                type="button"
                data-testid="confirm-remove-seller-btn"
                onClick={() => {
                  removeSellerStoreAndAccount(seller);
                  setConfirmRemoveSellerOpen(false);
                  setListing(null);
                  setPublishedShopId(null);
                  pushFlashToast(t.dangerZone.sellerRemovedToast);
                  if (onSellerRemoved) {
                    onSellerRemoved();
                  } else {
                    router.push("/");
                  }
                }}
                className="min-h-[46px] rounded-2xl bg-gradient-to-r from-red-500 to-[#f08046] px-4 text-xs sm:text-sm font-bold text-white shadow-lg hover:brightness-110 cursor-pointer"
              >
                {t.dangerZone.confirmRemoveSellerBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
