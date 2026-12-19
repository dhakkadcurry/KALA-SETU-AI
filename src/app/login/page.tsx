import React, { Suspense } from "react";
import UnifiedLoginClient from "@/components/UnifiedLoginClient";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#141312]" />}>
      <UnifiedLoginClient />
    </Suspense>
  );
}
