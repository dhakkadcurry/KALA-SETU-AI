"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Handicrafts3DScene from "./Handicrafts3DScene";
import Navbar from "./Navbar";
import ArtisanPrototypeStudio from "./ArtisanPrototypeStudio";
import { notifyPublishedShopsChanged } from "@/lib/storefront";

export default function StudioPageClient() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen text-[#faf7f2]">
      <Handicrafts3DScene />
      <Navbar activeTab="studio" />
      <main>
        <ArtisanPrototypeStudio
          onPublishedToShops={() => {
            notifyPublishedShopsChanged();
          }}
          onGoToShops={() => router.push("/")}
          onSellerRemoved={() => router.push("/")}
        />
      </main>
    </div>
  );
}
