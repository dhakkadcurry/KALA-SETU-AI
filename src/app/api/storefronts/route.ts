import { NextRequest, NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { getPreseededStorefronts } from "@/lib/samplePresets";
import { SAMPLE_SHOPS } from "@/data/sample_shops";
import { GeneratedListing } from "@/lib/types";

declare global {
  var __kalasetuStorefronts: Map<string, GeneratedListing> | undefined;
  var __kalasetuDiskLoaded: boolean | undefined;
}

const DATA_DIR = path.join(process.cwd(), ".kalasetu-data");
const STORE_FILE = path.join(DATA_DIR, "storefronts.json");

async function ensureStoreMap(): Promise<Map<string, GeneratedListing>> {
  if (!globalThis.__kalasetuStorefronts) {
    const map = new Map<string, GeneratedListing>();
    for (const item of [...SAMPLE_SHOPS, ...getPreseededStorefronts()]) {
      map.set(item.id, item);
    }
    globalThis.__kalasetuStorefronts = map;
  }

  if (!globalThis.__kalasetuDiskLoaded) {
    globalThis.__kalasetuDiskLoaded = true;
    try {
      const raw = await readFile(STORE_FILE, "utf-8");
      const saved = JSON.parse(raw) as GeneratedListing[];
      if (Array.isArray(saved)) {
        for (const item of saved) {
          if (item?.id) {
            globalThis.__kalasetuStorefronts.set(item.id, item);
          }
        }
      }
    } catch {
      // No existing runtime file yet
    }
  }

  return globalThis.__kalasetuStorefronts;
}

async function flushCustomStorefrontsToDisk(
  store: Map<string, GeneratedListing>
): Promise<void> {
  try {
    const seededIds = new Set([
      ...SAMPLE_SHOPS.map((s) => s.id),
      ...getPreseededStorefronts().map((s) => s.id),
    ]);
    const customEntries = Array.from(store.values())
      .filter((item) => !seededIds.has(item.id))
      .slice(0, 40);

    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(STORE_FILE, JSON.stringify(customEntries), "utf-8");
  } catch (err) {
    console.warn("Unable to flush storefronts to disk:", err);
  }
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  const store = await ensureStoreMap();

  if (id) {
    const listing = store.get(id);
    if (!listing) {
      return NextResponse.json(
        { error: "Storefront not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ listing });
  }

  return NextResponse.json({
    storefronts: Array.from(store.values()).slice(0, 40),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as GeneratedListing;
    if (!body?.id) {
      return NextResponse.json(
        { error: "Invalid storefront payload" },
        { status: 400 }
      );
    }
    const store = await ensureStoreMap();
    store.set(body.id, body);
    await flushCustomStorefrontsToDisk(store);
    return NextResponse.json({ ok: true, id: body.id });
  } catch {
    return NextResponse.json(
      { error: "Failed to save storefront" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const sellerId = url.searchParams.get("sellerId")?.trim() || "";
    const storeName = url.searchParams.get("storeName")?.trim() || "";
    if (!sellerId && !storeName) {
      return NextResponse.json({ ok: true, removed: 0 });
    }
    const store = await ensureStoreMap();
    let removed = 0;
    for (const [id, listing] of store.entries()) {
      const matchSellerId =
        Boolean(sellerId) &&
        (listing.sellerId === sellerId || listing.id === sellerId);
      const matchStoreName =
        Boolean(storeName) && listing.artisanName === storeName;
      if (matchSellerId || matchStoreName) {
        store.delete(id);
        removed += 1;
      }
    }
    if (removed > 0) {
      await flushCustomStorefrontsToDisk(store);
    }
    return NextResponse.json({ ok: true, removed });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete storefronts" },
      { status: 500 }
    );
  }
}
