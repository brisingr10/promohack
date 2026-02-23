"use client";

import { PromotionForm } from "@/components/admin/PromotionForm";

export default function NewPromotionPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">프로모션 수동 등록</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        새로운 프로모션을 직접 등록합니다.
      </p>
      <div className="mt-6">
        <PromotionForm mode="create" />
      </div>
    </div>
  );
}
