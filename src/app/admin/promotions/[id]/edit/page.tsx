"use client";

import { useEffect, useState, use } from "react";
import { createClient } from "@/lib/supabase/client";
import { PromotionForm } from "@/components/admin/PromotionForm";
import { Loader2 } from "lucide-react";

export default function EditPromotionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [initialData, setInitialData] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("promotions")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data, error }) => {
        if (error || !data) {
          setNotFound(true);
          setLoading(false);
          return;
        }

        setInitialData({
          slug: data.slug,
          service_name: data.service_name,
          service_name_ko: data.service_name_ko || "",
          logo_url: data.logo_url || "/logos/default.svg",
          category: data.category,
          url: data.url,
          benefit_type: data.benefit_type,
          benefit_description: data.benefit_description,
          benefit_estimated_value_krw: data.benefit_estimated_value_krw?.toString() || "",
          benefit_duration: data.benefit_duration || "",
          korea_status: data.korea_status,
          korea_status_note: data.korea_status_note || "",
          target_audience: data.target_audience || ["anyone"],
          is_student_only: data.is_student_only,
          requirements: data.requirements || ["none"],
          requirement_notes: data.requirement_notes || "",
          expiry_date: data.expiry_date || "",
          is_first_come_first_served: data.is_first_come_first_served,
          is_ongoing: data.is_ongoing,
          risk_level: data.risk_level,
          risk_note: data.risk_note || "",
          execution_steps_json: JSON.stringify(data.execution_steps || [], null, 2),
          cancellation_guide_json: data.cancellation_guide
            ? JSON.stringify(data.cancellation_guide, null, 2)
            : "",
          tags: (data.tags || []).join(", "),
          featured: data.featured,
          status: data.status,
        });
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center gap-2 py-16 text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        로딩 중...
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold">프로모션을 찾을 수 없습니다</h1>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">프로모션 편집</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {(initialData as Record<string, string>)?.service_name} 정보를 수정합니다.
      </p>
      <div className="mt-6">
        <PromotionForm
          mode="edit"
          promotionId={id}
          initialData={initialData as Record<string, unknown> as never}
        />
      </div>
    </div>
  );
}
