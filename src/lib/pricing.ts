import benchmarksData from "@/data/handicraft_benchmarks.json";
import {
  GeneratedListing,
  HandicraftBenchmark,
  PricingBreakdown,
  ShopCategory,
  SupportedLanguage,
} from "./types";

export const HANDICRAFT_BENCHMARKS: HandicraftBenchmark[] =
  benchmarksData as HandicraftBenchmark[];

export function getBenchmarkById(id: string): HandicraftBenchmark | undefined {
  return HANDICRAFT_BENCHMARKS.find((b) => b.id === id);
}

export function findBestBenchmark(
  query: string,
  categoryHint?: string
): HandicraftBenchmark {
  const normalized = `${query} ${categoryHint ?? ""}`.toLowerCase();

  let best: HandicraftBenchmark = HANDICRAFT_BENCHMARKS[0];
  let bestScore = -1;

  for (const item of HANDICRAFT_BENCHMARKS) {
    let score = 0;
    if (
      categoryHint &&
      item.category.toLowerCase().includes(categoryHint.toLowerCase())
    ) {
      score += 3;
    }
    if (normalized.includes(item.name.toLowerCase())) {
      score += 10;
    }
    for (const kw of item.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += kw.includes(" ") ? 5 : 3;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  return best;
}

export function computeGroundedPricing(
  benchmark: HandicraftBenchmark,
  opts?: {
    estimatedLaborHours?: number;
    localPriceMentioned?: number;
    materialCostHint?: number;
  }
): PricingBreakdown {
  const midMaterial = Math.round(
    (benchmark.materialCostRange.min + benchmark.materialCostRange.max) / 2
  );
  const materialCost =
    opts?.materialCostHint && opts.materialCostHint > 20
      ? Math.round(
          Math.min(
            Math.max(opts.materialCostHint, benchmark.materialCostRange.min * 0.8),
            benchmark.materialCostRange.max * 1.4
          )
        )
      : midMaterial;

  const midHours =
    (benchmark.typicalLaborHours.min + benchmark.typicalLaborHours.max) / 2;
  const laborHours =
    opts?.estimatedLaborHours && opts.estimatedLaborHours > 0.5
      ? Math.min(Math.max(opts.estimatedLaborHours, 1), 40)
      : midHours;

  const fairHourlyRate = benchmark.fairHourlyRateInr;
  const fairLaborValue = Math.round(laborHours * fairHourlyRate);

  const midLocal = Math.round(
    (benchmark.localFairPriceRange.min + benchmark.localFairPriceRange.max) / 2
  );
  const localFairPrice =
    opts?.localPriceMentioned && opts.localPriceMentioned > 40
      ? Math.round(opts.localPriceMentioned)
      : midLocal;

  const rawFloor = materialCost + fairLaborValue;
  const recommendedFloor = Math.max(
    Math.round(rawFloor / 10) * 10,
    Math.round((localFairPrice * 1.45) / 10) * 10
  );

  const midUrban = Math.round(
    (benchmark.urbanD2cPriceRange.min + benchmark.urbanD2cPriceRange.max) / 2 / 10
  ) * 10;
  const urbanBenchmark = Math.max(
    midUrban,
    Math.round((recommendedFloor * 1.25) / 10) * 10
  );

  const upliftPercent = Math.max(
    15,
    Math.round(((recommendedFloor - localFairPrice) / Math.max(localFairPrice, 1)) * 100)
  );

  return {
    materialCost,
    fairHourlyRate,
    fairLaborValue,
    localFairPrice,
    recommendedFloor,
    urbanBenchmark,
    upliftPercent,
    seasonalPeak: benchmark.seasonalPeak,
    seasonalDemandTip: benchmark.seasonalDemandTip,
  };
}

export function buildOndcCatalogPayload(
  listing: Pick<
    GeneratedListing,
    | "id"
    | "productTitle"
    | "category"
    | "cluster"
    | "craftStory"
    | "materialsDetected"
    | "estimatedLaborHours"
    | "seoTags"
    | "pricing"
    | "artisanName"
  > & { createdAt?: string }
): Record<string, unknown> {
  const domainCode =
    listing.category.toLowerCase().includes("handloom") ||
    listing.category.toLowerCase().includes("embroidery")
      ? "ONDC:RET12"
      : "ONDC:RET16";

  return {
    context: {
      domain: domainCode,
      country: "IND",
      city: "std:080",
      action: "on_search",
      core_version: "1.2.0",
      bap_id: "kalasetu-buyer-network.ondc.in",
      bpp_id: "kalasetu-artisan-seller.ondc.in",
      message_id: `ks-${listing.id}`,
      timestamp: listing.createdAt ?? "2026-12-01T10:00:00.000Z",
    },
    message: {
      catalog: {
        "bpp/descriptor": {
          name: "KalaSetu AI Rural Artisan Collective",
          short_desc: `Verified handmade crafts from ${listing.cluster}`,
          tags: [
            { code: "fair_trade_verified", list: [{ code: "status", value: "true" }] },
          ],
        },
        "bpp/providers": [
          {
            id: `provider-${listing.id}`,
            descriptor: {
              name: listing.artisanName,
              short_desc: `Artisan Collective — ${listing.cluster}`,
            },
            items: [
              {
                id: listing.id,
                descriptor: {
                  name: listing.productTitle,
                  short_desc: listing.craftStory.slice(0, 140),
                  long_desc: listing.craftStory,
                },
                category_id: listing.category,
                price: {
                  currency: "INR",
                  value: String(listing.pricing.recommendedFloor),
                  maximum_value: String(listing.pricing.urbanBenchmark),
                },
                quantity: {
                  available: { count: "15" },
                  maximum: { count: "10" },
                },
                fulfillment_id: "F1",
                time: {
                  label: "enable",
                  duration: "P3D",
                },
                "@ondc/org/returnable": false,
                "@ondc/org/cancellable": true,
                "@ondc/org/time_to_ship": "P2D",
                "@ondc/org/available_on_cod": true,
                tags: [
                  {
                    code: "artisan_fair_pricing",
                    list: [
                      {
                        code: "material_cost_inr",
                        value: String(listing.pricing.materialCost),
                      },
                      {
                        code: "labor_hours",
                        value: String(listing.estimatedLaborHours),
                      },
                      {
                        code: "fair_wage_per_hr_inr",
                        value: String(listing.pricing.fairHourlyRate),
                      },
                      {
                        code: "cluster_origin",
                        value: listing.cluster,
                      },
                    ],
                  },
                  {
                    code: "craft_attributes",
                    list: [
                      {
                        code: "materials",
                        value: listing.materialsDetected.join(", "),
                      },
                      {
                        code: "seo_keywords",
                        value: listing.seoTags.join(", "),
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    },
  };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function normalizeIndianPhone(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (!digits) return "919876543210";
  if (digits.length === 10) return `91${digits}`;
  if (digits.startsWith("0") && digits.length === 11) {
    return `91${digits.slice(1)}`;
  }
  return digits;
}

export function getLanguageDisplayName(code: SupportedLanguage): string {
  const map: Record<SupportedLanguage, string> = {
    en: "English",
    hi: "Hindi",
    bn: "Bengali",
    mr: "Marathi",
    ta: "Tamil",
    gu: "Gujarati",
  };
  return map[code] ?? "Hindi";
}

export function inferShopCategory(
  category: string,
  title = ""
): Exclude<ShopCategory, "all"> {
  const cat = category.toLowerCase();
  const text = `${category} ${title}`.toLowerCase();
  if (
    cat.includes("ceramic") ||
    text.includes("ceramic") ||
    text.includes("glazed") ||
    text.includes("khurja") ||
    text.includes("kulhad") ||
    text.includes("blue pottery") ||
    text.includes("planter pair")
  ) {
    return "ceramics";
  }
  if (cat.includes("terracotta") || cat.includes("pottery")) return "terracotta";
  if (cat.includes("embroid") || cat.includes("accessor")) return "embroidery";
  if (cat.includes("handloom") || cat.includes("textile")) return "handloom";
  if (cat.includes("metal") || cat.includes("brass")) return "brass";
  if (cat.includes("bamboo") || cat.includes("fiber")) return "bamboo";
  if (cat.includes("folk") || cat.includes("decor") || cat.includes("wood")) {
    return "folk";
  }

  if (
    text.includes("embroid") ||
    text.includes("potli") ||
    text.includes("clutch") ||
    text.includes("zardozi") ||
    text.includes("chikankari") ||
    text.includes("mirror")
  ) {
    return "embroidery";
  }
  if (
    text.includes("terracotta") ||
    text.includes("pottery") ||
    text.includes("clay") ||
    text.includes("diya")
  ) {
    return "terracotta";
  }
  if (
    text.includes("handloom") ||
    text.includes("silk") ||
    text.includes("saree") ||
    text.includes("stole") ||
    text.includes("shawl") ||
    text.includes("dupatta")
  ) {
    return "handloom";
  }
  if (
    text.includes("brass") ||
    text.includes("dhokra") ||
    text.includes("metal") ||
    text.includes("kalash") ||
    text.includes("bidri")
  ) {
    return "brass";
  }
  if (
    text.includes("bamboo") ||
    text.includes("cane") ||
    text.includes("sabai") ||
    text.includes("sikki") ||
    text.includes("basket") ||
    text.includes("fiber")
  ) {
    return "bamboo";
  }
  return "folk";
}
