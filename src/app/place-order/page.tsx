import React, { Suspense } from "react";
import PlaceOrderClient from "@/components/PlaceOrderClient";

export default function PlaceOrderPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#141312]" />}>
      <PlaceOrderClient />
    </Suspense>
  );
}
