import React, { Suspense } from "react";
import StudioPageClient from "@/components/StudioPageClient";

export default function StudioPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#141312]" />}>
      <StudioPageClient />
    </Suspense>
  );
}
