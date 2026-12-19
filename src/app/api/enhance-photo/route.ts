import { NextRequest, NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { SAMPLE_CRAFT_PRESETS } from "@/lib/samplePresets";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const imageEntry = formData.get("image");
    const sampleId = String(formData.get("sampleId") || "").trim();

    const apiKey = process.env.REMOVE_BG_API_KEY?.trim();

    if (!apiKey) {
      return NextResponse.json({
        mode: "studio-fallback",
        transparentPngDataUrl: null,
        message:
          "Studio lighting & backdrop fallback active (set REMOVE_BG_API_KEY for alpha cutout).",
      });
    }

    let imageBlob: Blob | null = null;
    if (imageEntry instanceof File && imageEntry.size > 0) {
      imageBlob = imageEntry;
    } else if (sampleId) {
      const preset = SAMPLE_CRAFT_PRESETS.find((s) => s.id === sampleId);
      if (preset) {
        const rel = preset.imagePath.replace(/^\//, "");
        const absPath = path.join(process.cwd(), "public", rel);
        const buf = await readFile(absPath);
        imageBlob = new Blob([buf], {
          type: preset.imagePath.endsWith(".png") ? "image/png" : "image/jpeg",
        });
      }
    }

    if (!imageBlob) {
      return NextResponse.json({
        mode: "studio-fallback",
        transparentPngDataUrl: null,
      });
    }

    const rbgForm = new FormData();
    rbgForm.append("image_file", imageBlob, "craft.jpg");
    rbgForm.append("size", "auto");
    rbgForm.append("format", "png");

    const rbgResponse = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: {
        "X-Api-Key": apiKey,
      },
      body: rbgForm,
    });

    if (!rbgResponse.ok) {
      console.warn(
        `Remove.bg responded with ${rbgResponse.status}; using studio fallback.`
      );
      return NextResponse.json({
        mode: "studio-fallback",
        transparentPngDataUrl: null,
      });
    }

    const arrayBuf = await rbgResponse.arrayBuffer();
    const base64 = Buffer.from(arrayBuf).toString("base64");

    return NextResponse.json({
      mode: "removebg",
      transparentPngDataUrl: `data:image/png;base64,${base64}`,
    });
  } catch (err) {
    console.warn("Enhance photo fallback engaged:", err);
    return NextResponse.json({
      mode: "studio-fallback",
      transparentPngDataUrl: null,
    });
  }
}
