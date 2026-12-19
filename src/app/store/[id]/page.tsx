import { Suspense } from "react";
import PublicStorefrontView from "@/components/PublicStorefrontView";
import { SAMPLE_SHOPS, SEEDED_SHOP_STORES } from "@/data/sample_shops";
import { getPreseededStorefronts } from "@/lib/samplePresets";

async function StorefrontAsyncEntry({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const preseeded =
    SAMPLE_SHOPS.find((item) => item.id === id) ??
    SEEDED_SHOP_STORES.find((store) => store.id === id)?.artworks[0] ??
    getPreseededStorefronts().find((item) => item.id === id) ??
    null;

  return <PublicStorefrontView id={id} initialListing={preseeded} />;
}

function StorefrontLoadingShell() {
  return (
    <div className="min-h-screen bg-[#141312] flex items-center justify-center p-6 text-[#faf7f2]">
      <div className="rounded-3xl border border-[#e2c48d]/20 bg-[#1c1a18]/80 px-8 py-10 text-center">
        <p className="font-display text-xl text-[#e2c48d]">
          Opening KalaSetu Storefront...
        </p>
      </div>
    </div>
  );
}

export default function StorePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<StorefrontLoadingShell />}>
      <StorefrontAsyncEntry params={params} />
    </Suspense>
  );
}
