import React, { Suspense } from "react";
import LandingPageClient from "@/components/LandingPageClient";

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#141312]" />}>
      <LandingPageClient />
    </Suspense>
  );
}
