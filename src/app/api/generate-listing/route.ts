import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  HANDICRAFT_BENCHMARKS,
  buildOndcCatalogPayload,
  computeGroundedPricing,
  findBestBenchmark,
  getBenchmarkById,
  getLanguageDisplayName,
  normalizeIndianPhone,
} from "@/lib/pricing";
import {
  SAMPLE_CRAFT_PRESETS,
  buildGroundedDemoListing,
} from "@/lib/samplePresets";
import { GeneratedListing, SupportedLanguage } from "@/lib/types";

const LISTING_SCHEMA = {
  type: "object",
  properties: {
    matchedBenchmarkId: { type: "string" },
    productTitle: { type: "string" },
    category: { type: "string" },
    cluster: { type: "string" },
    materialsDetected: { type: "array", items: { type: "string" } },
    estimatedLaborHours: { type: "number" },
    localPriceMentioned: { type: "number" },
    materialCostEstimate: { type: "number" },
    craftStory: { type: "string" },
    voiceTranscript: { type: "string" },
    seoTags: { type: "array", items: { type: "string" } },
    translations: {
      type: "object",
      properties: {
        en: {
          type: "object",
          properties: {
            title: { type: "string" },
            description: { type: "string" },
          },
          required: ["title", "description"],
        },
        hi: {
          type: "object",
          properties: {
            title: { type: "string" },
            description: { type: "string" },
          },
          required: ["title", "description"],
        },
        regional: {
          type: "object",
          properties: {
            language: { type: "string" },
            title: { type: "string" },
            description: { type: "string" },
          },
          required: ["language", "title", "description"],
        },
      },
      required: ["en", "hi", "regional"],
    },
    voiceSummaryScript: { type: "string" },
  },
  required: [
    "matchedBenchmarkId",
    "productTitle",
    "category",
    "cluster",
    "materialsDetected",
    "estimatedLaborHours",
    "localPriceMentioned",
    "craftStory",
    "seoTags",
    "translations",
    "voiceSummaryScript",
  ],
};

function sanitizeAudioMime(mime: string | undefined): string {
  const base = (mime || "audio/webm").split(";")[0].trim().toLowerCase();
  const allowed = new Set([
    "audio/wav",
    "audio/mp3",
    "audio/mpeg",
    "audio/ogg",
    "audio/webm",
    "audio/aac",
    "audio/flac",
    "audio/m4a",
    "audio/opus",
  ]);
  return allowed.has(base) ? base : "audio/webm";
}

function sanitizeImageMime(mime: string | undefined): string {
  const base = (mime || "image/jpeg").split(";")[0].trim().toLowerCase();
  const allowed = new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
  ]);
  return allowed.has(base) ? base : "image/jpeg";
}

function makeListingId(seed = "craft"): string {
  const slug =
    seed
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 14) || "craft";
  const rand = Math.random().toString(36).slice(2, 6);
  return `ks-${slug}-${rand}`;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const imageEntry = formData.get("image");
    const audioEntry = formData.get("audio");
    const rawLang = String(formData.get("language") || "hi") as SupportedLanguage;
    const language: SupportedLanguage = [
      "en",
      "hi",
      "bn",
      "mr",
      "ta",
      "gu",
    ].includes(rawLang)
      ? rawLang
      : "hi";
    const textNote = String(formData.get("textNote") || "").trim();
    const sampleId = String(formData.get("sampleId") || "").trim();
    const artisanName = String(formData.get("artisanName") || "").trim();
    const artisanPhoneRaw = String(formData.get("artisanPhone") || "").trim();
    const artisanPhone = normalizeIndianPhone(artisanPhoneRaw);
    const artisanUpiId = String(formData.get("artisanUpiId") || "").trim();

    const imageFile = imageEntry instanceof File ? imageEntry : null;
    const audioFile = audioEntry instanceof File ? audioEntry : null;

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });

        let imageBase64: string | null = null;
        let imageMime = "image/jpeg";

        if (imageFile && imageFile.size > 0) {
          const buf = Buffer.from(await imageFile.arrayBuffer());
          imageBase64 = buf.toString("base64");
          imageMime = sanitizeImageMime(imageFile.type);
        } else if (sampleId) {
          const preset = SAMPLE_CRAFT_PRESETS.find((s) => s.id === sampleId);
          if (preset) {
            const rel = preset.imagePath.replace(/^\//, "");
            const absPath = path.join(process.cwd(), "public", rel);
            const buf = await readFile(absPath);
            imageBase64 = buf.toString("base64");
            imageMime = preset.imagePath.endsWith(".png")
              ? "image/png"
              : "image/jpeg";
          }
        }

        let audioBase64: string | null = null;
        let audioMime = "audio/webm";
        if (audioFile && audioFile.size > 0) {
          const buf = Buffer.from(await audioFile.arrayBuffer());
          audioBase64 = buf.toString("base64");
          audioMime = sanitizeAudioMime(audioFile.type);
        }

        const benchmarkSummary = HANDICRAFT_BENCHMARKS.map((b) => ({
          id: b.id,
          name: b.name,
          category: b.category,
          cluster: b.cluster,
          materialsINR: `${b.materialCostRange.min}-${b.materialCostRange.max}`,
          hourlyRateINR: b.fairHourlyRateInr,
          hoursRange: `${b.typicalLaborHours.min}-${b.typicalLaborHours.max}`,
          localINR: `${b.localFairPriceRange.min}-${b.localFairPriceRange.max}`,
          urbanINR: `${b.urbanD2cPriceRange.min}-${b.urbanD2cPriceRange.max}`,
        }));

        const targetLangName = getLanguageDisplayName(language);
        const prompt = `You are KalaSetu AI, a fair-trade e-commerce & pricing co-pilot for Indian rural artisans.
Analyze the craft image and artisan voice note/text note.
Artisan preferred language: ${targetLangName} (${language}).
Artisan text note (if provided): ${textNote || "None provided — rely on voice audio and image."}

Reference Handicraft Benchmarks (select the closest matchedBenchmarkId):
${JSON.stringify(benchmarkSummary)}

Instructions:
1. Identify the handcrafted product, artisan materials visible, and craft cluster/technique.
2. Listen to the audio (if present) or read the text note to extract hours spent and current local price mentioned in INR. If not explicitly stated, estimate conservatively from the matched benchmark.
3. Generate:
   - Crisp buyer-ready English e-commerce title & heritage story ("craftStory", 2-3 compelling sentences).
   - Accurate Hindi ("hi") and target regional language ("regional" in ${targetLangName}) title & description.
   - 5 high-intent SEO tags.
   - A warm, clear 2-3 sentence spoken summary script ("voiceSummaryScript") in ${targetLangName} reassuring the artisan of their fair price math.
Return strictly valid JSON matching the schema.`;

        const contentBlocks: Array<
          | { type: "text"; text: string }
          | { type: "image"; data: string; mime_type: string }
          | { type: "audio"; data: string; mime_type: string }
        > = [{ type: "text", text: prompt }];

        if (imageBase64) {
          contentBlocks.push({
            type: "image",
            data: imageBase64,
            mime_type: imageMime,
          });
        }
        if (audioBase64) {
          contentBlocks.push({
            type: "audio",
            data: audioBase64,
            mime_type: audioMime,
          });
        }

        // Using gemini-4-hydrogen (recommended replacement for deprecated gemini-2.5-flash)
        const interaction = await ai.interactions.create({
          model: "gemini-4-hydrogen",
          input: contentBlocks,
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: LISTING_SCHEMA,
          },
        });

        const rawText = interaction.output_text;
        if (rawText) {
          const parsed = JSON.parse(rawText) as {
            matchedBenchmarkId?: string;
            productTitle: string;
            category: string;
            cluster: string;
            materialsDetected: string[];
            estimatedLaborHours: number;
            localPriceMentioned: number;
            materialCostEstimate?: number;
            craftStory: string;
            voiceTranscript?: string;
            seoTags: string[];
            translations: {
              en: { title: string; description: string };
              hi: { title: string; description: string };
              regional: { language: string; title: string; description: string };
            };
            voiceSummaryScript: string;
          };

          const benchmark =
            (parsed.matchedBenchmarkId
              ? getBenchmarkById(parsed.matchedBenchmarkId)
              : undefined) ??
            findBestBenchmark(
              `${parsed.productTitle} ${parsed.category} ${textNote}`,
              parsed.category
            );

          const laborHours =
            Number(parsed.estimatedLaborHours) > 0
              ? Number(parsed.estimatedLaborHours)
              : Number(
                  (
                    (benchmark.typicalLaborHours.min +
                      benchmark.typicalLaborHours.max) /
                    2
                  ).toFixed(1)
                );

          const pricing = computeGroundedPricing(benchmark, {
            estimatedLaborHours: laborHours,
            localPriceMentioned: Number(parsed.localPriceMentioned) || undefined,
            materialCostHint: Number(parsed.materialCostEstimate) || undefined,
          });

          const id = makeListingId(
            parsed.productTitle || sampleId || "craft"
          );
          const preset = SAMPLE_CRAFT_PRESETS.find((s) => s.id === sampleId);

          const listing: GeneratedListing = {
            id,
            createdAt: new Date().toISOString(),
            mode: "live-gemini",
            selectedLanguage: language,
            productTitle: parsed.productTitle || benchmark.name,
            category: parsed.category || benchmark.category,
            cluster: parsed.cluster || preset?.cluster || benchmark.cluster,
            materialsDetected: parsed.materialsDetected?.length
              ? parsed.materialsDetected
              : ["Natural handcrafted materials"],
            estimatedLaborHours: laborHours,
            localPriceMentioned: pricing.localFairPrice,
            craftStory: parsed.craftStory,
            seoTags: parsed.seoTags?.slice(0, 6) ?? [benchmark.category],
            translations: {
              en: parsed.translations.en,
              hi: parsed.translations.hi,
              regional: {
                language: targetLangName,
                code: language,
                title: parsed.translations.regional.title,
                description: parsed.translations.regional.description,
              },
              byLanguage: {
                en: parsed.translations.en,
                hi: parsed.translations.hi,
                [language]: {
                  title: parsed.translations.regional.title,
                  description: parsed.translations.regional.description,
                },
              },
            },
            pricing,
            voiceSummaryScript: parsed.voiceSummaryScript,
            voiceTranscript: parsed.voiceTranscript || textNote || undefined,
            artisanName:
              artisanName || preset?.artisanName || "Gramin Kala Collective",
            artisanPhone,
            artisanUpiId: artisanUpiId || undefined,
          };

          listing.ondcPayload = buildOndcCatalogPayload(listing);
          return NextResponse.json({ listing });
        }
      } catch (geminiErr) {
        console.warn(
          "Gemini live call unavailable, falling back to grounded demo engine:",
          geminiErr
        );
      }
    }

    // Grounded Demo Mode fallback (works seamlessly out-of-the-box with zero API keys)
    if (sampleId) {
      const listing = buildGroundedDemoListing({
        id: makeListingId(sampleId.replace("sample-", "")),
        language,
        sampleId,
        textNote,
        hasAudio: Boolean(audioFile && audioFile.size > 0),
        createdAt: new Date().toISOString(),
      });
      if (artisanName) listing.artisanName = artisanName;
      listing.artisanPhone = artisanPhone;
      if (artisanUpiId) listing.artisanUpiId = artisanUpiId;
      return NextResponse.json({ listing });
    }

    // Custom upload or voice note in Demo Mode: match against 30+ handicrafts dataset
    const searchSeed = [textNote, imageFile?.name ?? ""].join(" ").trim();
    const matched = findBestBenchmark(searchSeed);
    const id = makeListingId(matched.id);
    const listing = buildGroundedDemoListing({
      id,
      language,
      sampleId: SAMPLE_CRAFT_PRESETS.find((s) => s.benchmarkId === matched.id)?.id,
      textNote,
      hasAudio: Boolean(audioFile && audioFile.size > 0),
      createdAt: new Date().toISOString(),
    });

    // If matched benchmark wasn't one of the 3 preset shortcuts, customize specifically to the matched benchmark
    if (!SAMPLE_CRAFT_PRESETS.some((s) => s.benchmarkId === matched.id)) {
      const hours = Number(
        ((matched.typicalLaborHours.min + matched.typicalLaborHours.max) / 2).toFixed(1)
      );
      const pricing = computeGroundedPricing(matched, {
        estimatedLaborHours: hours,
      });
      listing.productTitle = matched.name;
      listing.category = matched.category;
      listing.cluster = matched.cluster;
      listing.estimatedLaborHours = hours;
      listing.localPriceMentioned = pricing.localFairPrice;
      listing.pricing = pricing;
      listing.craftStory = `Handcrafted in ${matched.cluster}, this ${matched.name.toLowerCase()} reflects ${hours} hours of dedicated rural craft mastery. ${matched.seasonalDemandTip}`;
      listing.translations.en = {
        title: matched.name,
        description: listing.craftStory,
      };
      listing.translations.hi = {
        title: `${matched.name} — प्रमाणित हस्तशिल्प`,
        description: `${matched.cluster} के ग्रामीण कारीगरों द्वारा ${hours} घंटे की मेहनत से हाथ से निर्मित।`,
      };
      listing.translations.regional = {
        language: getLanguageDisplayName(language),
        code: language,
        title: matched.name,
        description: listing.craftStory,
      };
      listing.seoTags = [
        matched.category,
        matched.cluster.split(",")[0],
        "Handmade India",
        "Fair Trade Craft",
        "Artisan Direct",
      ];
      listing.ondcPayload = buildOndcCatalogPayload(listing);
    }

    if (artisanName) listing.artisanName = artisanName;
    listing.artisanPhone = artisanPhone;
    if (artisanUpiId) listing.artisanUpiId = artisanUpiId;

    return NextResponse.json({ listing });
  } catch (err) {
    console.error("Error generating listing:", err);
    return NextResponse.json(
      { error: "Unable to analyze craft upload. Please try again." },
      { status: 500 }
    );
  }
}
