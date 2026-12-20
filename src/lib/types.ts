export type SupportedLanguage = "en" | "hi" | "bn" | "mr" | "ta" | "gu";

export type AppTab = "shops" | "studio";

export type ShopCategory =
  | "all"
  | "terracotta"
  | "ceramics"
  | "handloom"
  | "brass"
  | "embroidery"
  | "bamboo"
  | "folk";

export type PaymentMethod = "upi" | "cod" | "card";

export type OrderTrackingStep = 0 | 1 | 2 | 3;

export interface BuyerProfile {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  address: string;
  state: string;
  updatedAt: string;
}

export interface SavedAccountSession {
  role: "buyer" | "seller";
  email: string;
  name: string;
  storeName?: string;
  sellerId?: string;
  savedAt: string;
}

export interface SellerProfile {
  id: string;
  email: string;
  password: string;
  fullName: string;
  storeName: string;
  workPieceName: string;
  shopPhoto: string;
  workplacePhoto: string;
  workPiecePhotos: string[];
  aadhaarMasked: string;
  aadhaarLast4: string;
  phone: string;
  upiId: string;
  city?: string;
  state?: string;
  location?: string;
  createdAt: string;
}

export interface OrderRecord {
  orderId: string;
  buyerEmail: string;
  sellerId?: string;
  createdAt: string;
  itemId: string;
  itemTitle: string;
  storeName: string;
  itemImage: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryState: string;
  paymentMethod: PaymentMethod;
  trackingStep: OrderTrackingStep;
  clientRequestKey?: string;
}

export interface StoreOverride {
  storeName?: string;
  fullName?: string;
  workPieceName?: string;
  phone?: string;
  upiId?: string;
  city?: string;
  state?: string;
  location?: string;
  shopPhoto?: string;
  workplacePhoto?: string;
  paused?: boolean;
  updatedAt: string;
}

export interface StoreItemOverride {
  customPrice?: number;
  outOfStock?: boolean;
  removed?: boolean;
  updatedAt: string;
}

export interface SeededShopStore {
  id: string;
  shopName: string;
  artisanName: string;
  villageState: string;
  materialSpecialty: string;
  shopCategory: Exclude<ShopCategory, "all">;
  shopThumbnail: string;
  workplacePhoto: string;
  phone: string;
  upiId: string;
  email: string;
  password: string;
  aadhaarMasked: string;
  aadhaarLast4: string;
  localizedShop?: Record<
    SupportedLanguage,
    {
      shopName: string;
      artisanName: string;
      villageState: string;
      materialSpecialty: string;
    }
  >;
  artworks: ShopListing[];
}

export interface DemoBuyerAccount {
  id: string;
  email: string;
  password: string;
  fullName: string;
  phone: string;
  address: string;
  state: string;
  sampleOrders: OrderRecord[];
}

export interface LanguageMeta {
  code: SupportedLanguage;
  label: string;
  nativeLabel: string;
  speechLang: string;
  regionLabel: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  {
    code: "hi",
    label: "Hindi",
    nativeLabel: "हिन्दी",
    speechLang: "hi-IN",
    regionLabel: "Hindi (हिन्दी)",
  },
  {
    code: "en",
    label: "English",
    nativeLabel: "English",
    speechLang: "en-IN",
    regionLabel: "English (India)",
  },
  {
    code: "bn",
    label: "Bengali",
    nativeLabel: "বাংলা",
    speechLang: "bn-IN",
    regionLabel: "Bengali (বাংলা)",
  },
  {
    code: "mr",
    label: "Marathi",
    nativeLabel: "मराठी",
    speechLang: "mr-IN",
    regionLabel: "Marathi (मराठी)",
  },
  {
    code: "ta",
    label: "Tamil",
    nativeLabel: "தமிழ்",
    speechLang: "ta-IN",
    regionLabel: "Tamil (தமிழ்)",
  },
  {
    code: "gu",
    label: "Gujarati",
    nativeLabel: "ગુજરાતી",
    speechLang: "gu-IN",
    regionLabel: "Gujarati (ગુજરાતી)",
  },
];

export interface HandicraftBenchmark {
  id: string;
  name: string;
  category: string;
  cluster: string;
  keywords: string[];
  materialCostRange: { min: number; max: number };
  fairHourlyRateInr: number;
  typicalLaborHours: { min: number; max: number };
  localFairPriceRange: { min: number; max: number };
  urbanD2cPriceRange: { min: number; max: number };
  seasonalPeak: string;
  seasonalDemandTip: string;
  seasonalPeakByLanguage?: Partial<Record<SupportedLanguage, string>>;
  seasonalDemandTipByLanguage?: Partial<Record<SupportedLanguage, string>>;
}

export interface TranslationBlock {
  title: string;
  description: string;
}

export interface PricingBreakdown {
  materialCost: number;
  fairHourlyRate: number;
  fairLaborValue: number;
  localFairPrice: number;
  recommendedFloor: number;
  urbanBenchmark: number;
  upliftPercent: number;
  seasonalPeak: string;
  seasonalDemandTip: string;
  seasonalPeakByLanguage?: Partial<Record<SupportedLanguage, string>>;
  seasonalDemandTipByLanguage?: Partial<Record<SupportedLanguage, string>>;
}

export interface StudioPhotos {
  rawDataUrl: string;
  whiteCatalogDataUrl: string;
  warmStudioDataUrl: string;
  linenStudioDataUrl?: string;
  daylightStudioDataUrl?: string;
  enhancementMode: "removebg" | "local-ai-cutout" | "studio-fallback";
}

export interface GeneratedListing {
  id: string;
  createdAt: string;
  mode: "live-gemini" | "demo-grounded";
  selectedLanguage: SupportedLanguage;
  productTitle: string;
  category: string;
  cluster: string;
  materialsDetected: string[];
  estimatedLaborHours: number;
  localPriceMentioned: number;
  craftStory: string;
  careInstructions?: string;
  careInstructionsByLanguage?: Partial<Record<SupportedLanguage, string>>;
  giTagEligible?: boolean;
  giTagLabel?: string;
  giTagLabelByLanguage?: Partial<Record<SupportedLanguage, string>>;
  craftTechnique?: string;
  aiReview?: string;
  aiReviewByLanguage?: Partial<Record<SupportedLanguage, string>>;
  seoTags: string[];
  translations: {
    en: TranslationBlock;
    hi: TranslationBlock;
    regional: {
      language: string;
      code: SupportedLanguage;
      title: string;
      description: string;
    };
    byLanguage?: Partial<Record<SupportedLanguage, TranslationBlock>>;
  };
  pricing: PricingBreakdown;
  customAskingPrice?: number;
  outOfStock?: boolean;
  voiceSummaryScript: string;
  voiceSummaryByLanguage?: Partial<Record<SupportedLanguage, string>>;
  voiceTranscript?: string;
  artisanName: string;
  artisanPhone?: string;
  artisanUpiId?: string;
  sellerId?: string;
  photos?: StudioPhotos;
  ondcPayload?: Record<string, unknown>;
}

export interface ShopListing extends GeneratedListing {
  shopCategory: Exclude<ShopCategory, "all">;
  categories?: Exclude<ShopCategory, "all">[];
  stateLocation: string;
  verifiedFairTrade: boolean;
  isNew?: boolean;
  publishedAt?: number;
  sellerId?: string;
  workplacePhoto?: string;
  workPiecePhotos?: string[];
  localizedMeta?: Record<
    SupportedLanguage,
    {
      title: string;
      description: string;
      artisanName: string;
      stateLocation: string;
      seasonalTip: string;
      aiReview?: string;
    }
  >;
}

export interface SampleCraftPreset {
  id: string;
  benchmarkId: string;
  label: string;
  subtitle: string;
  imagePath: string;
  artisanName: string;
  cluster: string;
  localPrice: number;
  laborHours: number;
  careInstructions?: string;
  careInstructionsByLanguage?: Partial<Record<SupportedLanguage, string>>;
  giTagEligible?: boolean;
  giTagLabel?: string;
  giTagLabelByLanguage?: Partial<Record<SupportedLanguage, string>>;
  craftTechnique?: string;
  aiReviewByLanguage?: Partial<Record<SupportedLanguage, string>>;
  transcripts: Record<SupportedLanguage, string>;
}
