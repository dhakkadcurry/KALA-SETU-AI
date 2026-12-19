import React, { Suspense } from "react";
import SellerStoreDashboardClient from "@/components/SellerStoreDashboardClient";

export default function SellerStorePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#141312]" />}>
      <SellerStoreDashboardClient />
    </Suspense>
  );
}
