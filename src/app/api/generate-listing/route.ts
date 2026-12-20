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
    aiReview: { type: "string" },
    careInstructions: { type: "string" },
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
   - A concise 1-2 sentence AI quality & fair-pricing review ("aiReview") written strictly in ${targetLangName} summarizing authenticity, handwork value, and fair-price benefit.
   - Practical craft care instructions ("careInstructions") written strictly in ${targetLangName}.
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
            aiReview?: string;
            careInstructions?: string;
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
            aiReview: parsed.aiReview || undefined,
            aiReviewByLanguage: parsed.aiReview
              ? { [language]: parsed.aiReview }
              : undefined,
            careInstructions: parsed.careInstructions || undefined,
            careInstructionsByLanguage: parsed.careInstructions
              ? { [language]: parsed.careInstructions }
              : undefined,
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
            voiceSummaryByLanguage: { [language]: parsed.voiceSummaryScript },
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
      listing.translations.byLanguage = {
        en: listing.translations.en,
        hi: listing.translations.hi,
        bn: {
          title: `${matched.name} — খাঁটি হস্তশিল্প`,
          description: `${matched.cluster}-এর গ্রামীণ শিল্পীদের ${hours} ঘণ্টার নিপুণ পরিশ্রমে হাতে তৈরি।`,
        },
        mr: {
          title: `${matched.name} — प्रमाणित हस्तकला`,
          description: `${matched.cluster} येथील ग्रामीण कारागिरांनी ${hours} तासांच्या मेहनतीने हाताने तयार केलेले.`,
        },
        ta: {
          title: `${matched.name} — சான்றளிக்கப்பட்ட கைவினைப் பொருள்`,
          description: `${matched.cluster} கிராமப்புற கைவினைஞர்களால் ${hours} மணி நேர உழைப்பில் கையால் செய்யப்பட்டது.`,
        },
        gu: {
          title: `${matched.name} — પ્રમાણિત હસ્તકલા`,
          description: `${matched.cluster} ના ગ્રામીણ કારીગરો દ્વારા ${hours} કલાકની મહેનતથી હાથેથી નિર્મિત.`,
        },
      };
      listing.translations.regional = {
        language: getLanguageDisplayName(language),
        code: language,
        title: listing.translations.byLanguage[language]?.title ?? matched.name,
        description:
          listing.translations.byLanguage[language]?.description ??
          listing.craftStory,
      };
      const customAiReviews: Record<SupportedLanguage, string> = {
        en: `Verified authentic handmade craft from ${matched.cluster}. Direct pricing safeguards ${hours}h of fair artisan labor vs. local middleman rates.`,
        hi: `${matched.cluster} का प्रमाणित हस्तशिल्प। सीधी कीमत ${hours} घंटे के उचित कारीगर श्रम की रक्षा करती है।`,
        bn: `${matched.cluster}-এর খাঁটি হস্তশিল্প। সরাসরি দাম ${hours} ঘণ্টার ন্যায্য শ্রম নিশ্চিত করে।`,
        mr: `${matched.cluster} येथील अस्सल हस्तकला. थेट किंमत ${hours} तासांच्या न्याय्य कारागीर श्रमाचे संरक्षण करते.`,
        ta: `${matched.cluster}-இன் உண்மையான கைவினைப் பொருள். நேரடி விலை ${hours} மணி நேர நியாயமான உழைப்பைப் பாதுகாக்கிறது.`,
        gu: `${matched.cluster} ની પ્રમાણિત હસ્તકલા. સીધી કિંમત સ્થાનિક વચેટિયાના દર સામે ${hours} કલાકના વાજબી કારીગર શ્રમનું રક્ષણ કરે છે.`,
      };
      listing.aiReviewByLanguage = customAiReviews;
      listing.aiReview = customAiReviews[language];

      const customVoiceSummaries: Record<SupportedLanguage, string> = {
        en: `Recommended fair price is ₹${pricing.recommendedFloor}, covering materials and ${hours} hours of skilled labor.`,
        hi: `अनुशंसित उचित कीमत ₹${pricing.recommendedFloor} है, जिसमें सामग्री और ${hours} घंटे की मेहनत शामिल है।`,
        bn: `প্রস্তাবিত ন্যায্য দাম ₹${pricing.recommendedFloor}, যাতে কাঁচামাল ও ${hours} ঘণ্টার শ্রম অন্তর্ভুক্ত।`,
        mr: `शिफारस केलेली न्याय्य किंमत ₹${pricing.recommendedFloor} आहे, ज्यात साहित्य व ${hours} तासांचे श्रम समाविष्ट आहे.`,
        ta: `பரிந்துரைக்கப்பட்ட நியாயமான விலை ₹${pricing.recommendedFloor}; இதில் மூலப்பொருள் மற்றும் ${hours} மணி நேர உழைப்பு அடங்கும்.`,
        gu: `ભલામણ કરેલ વાજબી કિંમત ₹${pricing.recommendedFloor} છે, જેમાં કાચો માલ અને ${hours} કલાકની મહેનત સામેલ છે.`,
      };
      listing.voiceSummaryByLanguage = customVoiceSummaries;
      listing.voiceSummaryScript = customVoiceSummaries[language];

      const customCareInstructions: Record<SupportedLanguage, string> = {
        en: "Clean gently with a soft dry cloth. Store in a cool, dry place away from direct moisture.",
        hi: "नरम सूखे कपड़े से हल्के से साफ करें। नमी से दूर ठंडी और सूखी जगह पर रखें।",
        bn: "নরম শুকনো কাপড় দিয়ে আলতোভাবে পরিষ্কার করুন। আর্দ্রতা থেকে দূরে শুকনো স্থানে রাখুন।",
        mr: "मऊ कोरड्या कापडाने हलक्या हाताने स्वच्छ करा. ओलाव्यापासून दूर थंड, कोरड्या जागी ठेवा.",
        ta: "மென்மையான உலர்ந்த துணியால் துடைக்கவும். ஈரப்பதம் இல்லாத குளிர்ந்த, உலர்ந்த இடத்தில் சேமிக்கவும்.",
        gu: "નરમ સૂકા કપડાથી હળવેથી સાફ કરો. ભેજથી દૂર ઠંડી અને સૂકી જગ્યાએ સાચવો.",
      };
      listing.careInstructionsByLanguage = customCareInstructions;
      listing.careInstructions = customCareInstructions[language];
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
