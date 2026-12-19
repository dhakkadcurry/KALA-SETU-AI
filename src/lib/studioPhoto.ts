export interface CompressedImageResult {
  file: File;
  dataUrl: string;
}

/**
 * Compresses an image file or URL on the client for low-bandwidth rural mobile uploads.
 */
export async function compressImageToDataUrl(
  source: File | string,
  maxDimension = 1024,
  quality = 0.84
): Promise<CompressedImageResult> {
  const img = await loadImage(source);
  const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }

  ctx.drawImage(img, 0, 0, width, height);
  const dataUrl = canvas.toDataURL("image/jpeg", quality);
  const blob = await (await fetch(dataUrl)).blob();
  const file = new File([blob], "craft-compressed.jpg", { type: "image/jpeg" });

  return { file, dataUrl };
}

/**
 * Attempts free zero-key browser WebAssembly background removal with a strict timeout
 * so offline/slow connections never stall the 30-second artisan workflow.
 */
export async function tryLocalAiBackgroundRemoval(
  rawDataUrl: string,
  timeoutMs = 7500
): Promise<string | null> {
  if (typeof window === "undefined") return null;

  try {
    const removalTask = (async () => {
      const { removeBackground } = await import("@imgly/background-removal");
      const response = await fetch(rawDataUrl);
      const inputBlob = await response.blob();
      const outputBlob = await removeBackground(inputBlob, {
        model: "isnet_quint8",
        output: { format: "image/png", quality: 0.9 },
      });
      return await blobToDataUrl(outputBlob);
    })();

    const timeoutTask = new Promise<null>((resolve) =>
      setTimeout(() => resolve(null), timeoutMs)
    );

    return await Promise.race([removalTask, timeoutTask]);
  } catch (err) {
    console.warn("In-browser AI cutout skipped, using studio fallback:", err);
    return null;
  }
}

/**
 * Builds both Pure White Catalog & Warm Studio Backdrop versions.
 * When Remove.bg or local WASM cutout returns a transparent PNG cutout, it composites cleanly with drop shadow.
 * Otherwise, it applies clean studio lighting, clarity enhancement, and soft studio matting.
 */
export async function buildStudioBackdrops(params: {
  rawDataUrl: string;
  transparentCutoutDataUrl?: string | null;
  enableLocalAiCutout?: boolean;
}): Promise<{
  whiteCatalogDataUrl: string;
  warmStudioDataUrl: string;
  linenStudioDataUrl: string;
  daylightStudioDataUrl: string;
  usedLocalAiCutout: boolean;
}> {
  let cutout = params.transparentCutoutDataUrl ?? null;
  let usedLocalAiCutout = false;

  if (!cutout && params.enableLocalAiCutout) {
    const localCutout = await tryLocalAiBackgroundRemoval(params.rawDataUrl);
    if (localCutout) {
      cutout = localCutout;
      usedLocalAiCutout = true;
    }
  }

  const hasCutout = Boolean(cutout);
  const sourceImg = await loadImage(cutout || params.rawDataUrl);

  const whiteCatalogDataUrl = renderBackdropVariant(
    sourceImg,
    "white",
    hasCutout
  );
  const warmStudioDataUrl = renderBackdropVariant(
    sourceImg,
    "warm",
    hasCutout
  );
  const linenStudioDataUrl = renderBackdropVariant(
    sourceImg,
    "linen",
    hasCutout
  );
  const daylightStudioDataUrl = renderBackdropVariant(
    sourceImg,
    "daylight",
    hasCutout
  );

  return {
    whiteCatalogDataUrl,
    warmStudioDataUrl,
    linenStudioDataUrl,
    daylightStudioDataUrl,
    usedLocalAiCutout,
  };
}

function renderBackdropVariant(
  img: HTMLImageElement,
  variant: "white" | "warm" | "linen" | "daylight",
  isTransparentCutout: boolean
): string {
  const size = 900;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  if (variant === "white" || variant === "daylight") {
    const bgGrad = ctx.createRadialGradient(
      size * (variant === "daylight" ? 0.35 : 0.5),
      size * (variant === "daylight" ? 0.25 : 0.45),
      70,
      size * 0.5,
      size * 0.5,
      size * 0.78
    );
    if (variant === "daylight") {
      bgGrad.addColorStop(0, "#fffdf9");
      bgGrad.addColorStop(0.55, "#f3f6f8");
      bgGrad.addColorStop(1, "#dde4ea");
    } else {
      bgGrad.addColorStop(0, "#ffffff");
      bgGrad.addColorStop(0.75, "#fbfaf8");
      bgGrad.addColorStop(1, "#efeae3");
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, size, size);
  } else if (variant === "linen") {
    const bgGrad = ctx.createRadialGradient(
      size * 0.5,
      size * 0.4,
      80,
      size * 0.5,
      size * 0.5,
      size * 0.78
    );
    bgGrad.addColorStop(0, "#faf6ee");
    bgGrad.addColorStop(0.6, "#ede5d6");
    bgGrad.addColorStop(1, "#d9ceb9");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, size, size);
    // Subtle woven linen grain
    ctx.save();
    ctx.strokeStyle = "rgba(130, 114, 88, 0.06)";
    ctx.lineWidth = 1;
    for (let y = 0; y < size; y += 8) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
    }
    for (let x = 0; x < size; x += 12) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
    ctx.restore();
  } else {
    const bgGrad = ctx.createRadialGradient(
      size * 0.5,
      size * 0.36,
      60,
      size * 0.5,
      size * 0.55,
      size * 0.78
    );
    bgGrad.addColorStop(0, "#f9ede1");
    bgGrad.addColorStop(0.58, "#e8c4a6");
    bgGrad.addColorStop(1, "#bd7b52");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, size, size);

    const woodGrad = ctx.createLinearGradient(0, size * 0.66, 0, size);
    woodGrad.addColorStop(0, "rgba(130, 74, 42, 0.14)");
    woodGrad.addColorStop(1, "rgba(88, 46, 22, 0.34)");
    ctx.fillStyle = woodGrad;
    ctx.fillRect(0, size * 0.66, size, size * 0.34);
  }

  if (isTransparentCutout) {
    ctx.save();
    ctx.fillStyle =
      variant === "white" ? "rgba(25, 20, 16, 0.16)" : "rgba(46, 28, 16, 0.28)";
    ctx.filter = "blur(20px)";
    ctx.beginPath();
    ctx.ellipse(
      size * 0.5,
      size * 0.81,
      size * 0.26,
      size * 0.048,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.restore();

    const maxDraw = size * 0.76;
    const scale = Math.min(maxDraw / img.width, maxDraw / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    const dx = (size - dw) / 2;
    const dy = (size - dh) / 2 - 14;

    ctx.save();
    ctx.filter = "contrast(1.06) saturate(1.08) brightness(1.04)";
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
  } else {
    ctx.save();
    ctx.fillStyle =
      variant === "white" ? "rgba(25, 20, 16, 0.14)" : "rgba(45, 25, 12, 0.25)";
    ctx.filter = "blur(22px)";
    ctx.beginPath();
    ctx.roundRect(size * 0.13, size * 0.13, size * 0.74, size * 0.74, 34);
    ctx.fill();
    ctx.restore();

    const offscreen = document.createElement("canvas");
    offscreen.width = size;
    offscreen.height = size;
    const octx = offscreen.getContext("2d");

    if (octx) {
      const padding = size * 0.1;
      const box = size - padding * 2;
      const imgAspect = img.width / img.height;
      let sx = 0;
      let sy = 0;
      let sw = img.width;
      let sh = img.height;
      if (imgAspect > 1) {
        sw = img.height;
        sx = (img.width - sw) / 2;
      } else if (imgAspect < 1) {
        sh = img.width;
        sy = (img.height - sh) / 2;
      }

      octx.save();
      octx.beginPath();
      octx.roundRect(padding, padding, box, box, 28);
      octx.clip();
      octx.filter =
        variant === "white"
          ? "brightness(1.13) contrast(1.1) saturate(1.12)"
          : variant === "daylight"
          ? "brightness(1.16) contrast(1.08) saturate(1.06)"
          : variant === "linen"
          ? "brightness(1.07) contrast(1.06) saturate(1.04) sepia(0.04)"
          : "brightness(1.08) contrast(1.12) saturate(1.16) sepia(0.08)";
      octx.drawImage(img, sx, sy, sw, sh, padding, padding, box, box);

      const edgeFade = octx.createRadialGradient(
        size * 0.5,
        size * 0.5,
        box * 0.26,
        size * 0.5,
        size * 0.5,
        box * 0.62
      );
      edgeFade.addColorStop(0, "rgba(255,255,255,0)");
      edgeFade.addColorStop(
        1,
        variant === "white"
          ? "rgba(255,255,255,0.68)"
          : variant === "daylight"
          ? "rgba(235,241,246,0.58)"
          : variant === "linen"
          ? "rgba(237,229,214,0.62)"
          : "rgba(232,196,166,0.56)"
      );
      octx.fillStyle = edgeFade;
      octx.fillRect(padding, padding, box, box);
      octx.restore();

      ctx.drawImage(offscreen, 0, 0);

      ctx.strokeStyle =
        variant === "white"
          ? "rgba(226, 196, 141, 0.45)"
          : variant === "daylight"
          ? "rgba(180, 198, 214, 0.5)"
          : variant === "linen"
          ? "rgba(184, 166, 134, 0.48)"
          : "rgba(240, 128, 70, 0.42)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(padding, padding, box, box, 28);
      ctx.stroke();
    }
  }

  ctx.save();
  ctx.fillStyle =
    variant === "white" ? "rgba(28, 26, 24, 0.78)" : "rgba(28, 26, 24, 0.82)";
  ctx.beginPath();
  ctx.roundRect(size - 230, size - 56, 200, 34, 17);
  ctx.fill();
  ctx.fillStyle = "#e2c48d";
  ctx.font = "600 13px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(
    variant === "white"
      ? "AI CATALOG STUDIO"
      : variant === "daylight"
      ? "NATURAL DAYLIGHT"
      : variant === "linen"
      ? "MINIMAL LINEN STUDIO"
      : "WARM TERRACOTTA",
    size - 130,
    size - 38
  );
  ctx.restore();

  return canvas.toDataURL("image/jpeg", 0.9);
}

function loadImage(source: File | string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    let objectUrl: string | null = null;

    img.onload = () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = (err) => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      reject(err);
    };

    if (typeof source === "string") {
      img.src = source;
    } else {
      objectUrl = URL.createObjectURL(source);
      img.src = objectUrl;
    }
  });
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
