import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { SUPPORTED_LANGUAGES, SupportedLanguage } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      text?: string;
      language?: SupportedLanguage;
    };
    const text = (body.text || "").trim();
    const language = body.language || "hi";

    if (!text) {
      return NextResponse.json(
        { error: "Missing text for speech synthesis" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json({
        audioDataUrl: null,
        fallback: true,
      });
    }

    const langMeta =
      SUPPORTED_LANGUAGES.find((l) => l.code === language) ??
      SUPPORTED_LANGUAGES[0];

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { apiVersion: "v1beta" },
      });

      const interaction = await ai.interactions.create({
        model: "gemini-3.8-flash-tts",
        input: [
          {
            type: "text",
            text,
            annotations: [
              {
                type: "speech_metadata",
                speaker: "KalaSetu",
                style:
                  "Warm, reassuring, respectful Indian craft advisor speaking clearly",
              },
            ],
          },
        ],
        response_format: {
          type: "audio",
          mime_type: "audio/wav",
        },
        generation_config: {
          speech_config: [
            {
              speaker: "KalaSetu",
              voice: "Kore",
              language: langMeta.speechLang,
            },
          ],
        },
      });

      if (interaction.output_audio?.data) {
        const mime = interaction.output_audio.mime_type || "audio/wav";
        return NextResponse.json({
          audioDataUrl: `data:${mime};base64,${interaction.output_audio.data}`,
          mode: "gemini-3.8-flash-tts",
          fallback: false,
        });
      }
    } catch (ttsErr) {
      console.warn(
        "Gemini neural TTS unavailable, falling back to browser speechSynthesis:",
        ttsErr
      );
    }

    return NextResponse.json({
      audioDataUrl: null,
      fallback: true,
    });
  } catch {
    return NextResponse.json({
      audioDataUrl: null,
      fallback: true,
    });
  }
}
