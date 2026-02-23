"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Save, Loader2 } from "lucide-react";

interface PromotionFormData {
  slug: string;
  service_name: string;
  service_name_ko: string;
  logo_url: string;
  category: string;
  url: string;
  benefit_type: string;
  benefit_description: string;
  benefit_estimated_value_krw: string;
  benefit_duration: string;
  korea_status: string;
  korea_status_note: string;
  target_audience: string[];
  is_student_only: boolean;
  requirements: string[];
  requirement_notes: string;
  expiry_date: string;
  is_first_come_first_served: boolean;
  is_ongoing: boolean;
  risk_level: string;
  risk_note: string;
  execution_steps_json: string;
  cancellation_guide_json: string;
  tags: string;
  featured: boolean;
  status: string;
}

const defaultFormData: PromotionFormData = {
  slug: "",
  service_name: "",
  service_name_ko: "",
  logo_url: "/logos/default.svg",
  category: "ai-saas",
  url: "",
  benefit_type: "free_trial",
  benefit_description: "",
  benefit_estimated_value_krw: "",
  benefit_duration: "",
  korea_status: "available",
  korea_status_note: "",
  target_audience: ["anyone"],
  is_student_only: false,
  requirements: ["none"],
  requirement_notes: "",
  expiry_date: "",
  is_first_come_first_served: false,
  is_ongoing: false,
  risk_level: "low",
  risk_note: "",
  execution_steps_json: "[]",
  cancellation_guide_json: "",
  tags: "",
  featured: false,
  status: "approved",
};

interface PromotionFormProps {
  mode: "create" | "edit";
  initialData?: Partial<PromotionFormData>;
  promotionId?: string; // DB UUID for edit mode
}

const audienceOptions = [
  { value: "anyone", label: "누구나" },
  { value: "new_user", label: "신규 사용자" },
  { value: "existing_user", label: "기존 사용자" },
  { value: "student", label: "학생" },
];

const requirementOptions = [
  { value: "none", label: "없음" },
  { value: "card", label: "카드" },
  { value: "phone", label: "전화번호" },
  { value: "email", label: "이메일" },
  { value: "student_id", label: "학생증" },
  { value: "vpn", label: "VPN" },
];

export function PromotionForm({ mode, initialData, promotionId }: PromotionFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<PromotionFormData>({
    ...defaultFormData,
    ...initialData,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof PromotionFormData>(key: K, value: PromotionFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function toggleArrayItem(key: "target_audience" | "requirements", value: string) {
    setForm((prev) => {
      const arr = prev[key];
      if (arr.includes(value)) {
        const next = arr.filter((v) => v !== value);
        return { ...prev, [key]: next.length ? next : ["none"] };
      }
      const next = [...arr.filter((v) => v !== "none"), value];
      return { ...prev, [key]: next };
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.service_name || !form.url || !form.benefit_description) {
      setError("서비스명, URL, 혜택 설명은 필수입니다.");
      return;
    }

    setSaving(true);
    const supabase = createClient();

    const slug = form.slug || form.service_name
      .toLowerCase()
      .replace(/[^a-z0-9가-힣]+/g, "-")
      .replace(/^-|-$/g, "") + "-" + Date.now().toString(36);

    let executionSteps: unknown = [];
    try {
      executionSteps = form.execution_steps_json ? JSON.parse(form.execution_steps_json) : [];
    } catch {
      setError("실행 가이드 JSON 형식이 올바르지 않습니다.");
      setSaving(false);
      return;
    }

    let cancellationGuide: unknown = null;
    if (form.cancellation_guide_json.trim()) {
      try {
        cancellationGuide = JSON.parse(form.cancellation_guide_json);
      } catch {
        setError("자동결제 방지 JSON 형식이 올바르지 않습니다.");
        setSaving(false);
        return;
      }
    }

    const row = {
      slug,
      service_name: form.service_name,
      service_name_ko: form.service_name_ko || null,
      logo_url: form.logo_url,
      category: form.category,
      url: form.url,
      benefit_type: form.benefit_type,
      benefit_description: form.benefit_description,
      benefit_estimated_value_krw: form.benefit_estimated_value_krw
        ? parseInt(form.benefit_estimated_value_krw, 10)
        : null,
      benefit_duration: form.benefit_duration || null,
      korea_status: form.korea_status,
      korea_status_note: form.korea_status_note || null,
      target_audience: form.target_audience,
      is_student_only: form.is_student_only,
      requirements: form.requirements,
      requirement_notes: form.requirement_notes || null,
      expiry_date: form.expiry_date || null,
      is_first_come_first_served: form.is_first_come_first_served,
      is_ongoing: form.is_ongoing,
      risk_level: form.risk_level,
      risk_note: form.risk_note || null,
      execution_steps: executionSteps,
      cancellation_guide: cancellationGuide,
      last_verified_date: new Date().toISOString().split("T")[0],
      success_count: 0,
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      featured: form.featured,
      status: form.status,
      source: "manual" as const,
    };

    let result;
    if (mode === "edit" && promotionId) {
      result = await supabase
        .from("promotions")
        .update(row)
        .eq("id", promotionId);
    } else {
      result = await supabase.from("promotions").insert(row);
    }

    if (result.error) {
      setError(result.error.message);
      setSaving(false);
      return;
    }

    router.push("/admin/promotions");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Basic info */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">기본 정보</legend>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium">서비스명 (영문) *</label>
            <Input
              value={form.service_name}
              onChange={(e) => update("service_name", e.target.value)}
              placeholder="ChatGPT"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">서비스명 (한국어)</label>
            <Input
              value={form.service_name_ko}
              onChange={(e) => update("service_name_ko", e.target.value)}
              placeholder="챗GPT"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">URL *</label>
          <Input
            value={form.url}
            onChange={(e) => update("url", e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium">카테고리</label>
            <Select value={form.category} onValueChange={(v) => update("category", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="ai-saas">AI·SaaS</SelectItem>
                <SelectItem value="education">교육</SelectItem>
                <SelectItem value="ott">구독(OTT)</SelectItem>
                <SelectItem value="shopping">쇼핑</SelectItem>
                <SelectItem value="finance">금융</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">상태</label>
            <Select value={form.status} onValueChange={(v) => update("status", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="approved">게시</SelectItem>
                <SelectItem value="draft">초안</SelectItem>
                <SelectItem value="pending_review">검토 중</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </fieldset>

      {/* Benefit */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">혜택 정보</legend>

        <div>
          <label className="mb-1 block text-sm font-medium">혜택 유형</label>
          <Select value={form.benefit_type} onValueChange={(v) => update("benefit_type", v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="free_trial">무료 체험</SelectItem>
              <SelectItem value="credit">크레딧</SelectItem>
              <SelectItem value="discount_percent">할인 (%)</SelectItem>
              <SelectItem value="discount_amount">할인 (금액)</SelectItem>
              <SelectItem value="free_tier">무료 제공</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">혜택 설명 *</label>
          <Input
            value={form.benefit_description}
            onChange={(e) => update("benefit_description", e.target.value)}
            placeholder="Pro 플랜 3개월 무료"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium">예상 가치 (원)</label>
            <Input
              type="number"
              value={form.benefit_estimated_value_krw}
              onChange={(e) => update("benefit_estimated_value_krw", e.target.value)}
              placeholder="54000"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">기간</label>
            <Input
              value={form.benefit_duration}
              onChange={(e) => update("benefit_duration", e.target.value)}
              placeholder="3개월"
            />
          </div>
        </div>
      </fieldset>

      {/* Korea status */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">한국 이용</legend>

        <div>
          <label className="mb-1 block text-sm font-medium">한국 가능 여부</label>
          <Select value={form.korea_status} onValueChange={(v) => update("korea_status", v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="available">가능</SelectItem>
              <SelectItem value="conditional">조건부</SelectItem>
              <SelectItem value="unavailable">불가</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">한국 이용 참고사항</label>
          <Input
            value={form.korea_status_note}
            onChange={(e) => update("korea_status_note", e.target.value)}
            placeholder="한국 카드 결제 필요"
          />
        </div>
      </fieldset>

      {/* Target & Requirements */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">대상 & 조건</legend>

        <div>
          <label className="mb-2 block text-sm font-medium">대상</label>
          <div className="flex flex-wrap gap-4">
            {audienceOptions.map((opt) => (
              <label key={opt.value} className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={form.target_audience.includes(opt.value)}
                  onCheckedChange={() => toggleArrayItem("target_audience", opt.value)}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">필요 조건</label>
          <div className="flex flex-wrap gap-4">
            {requirementOptions.map((opt) => (
              <label key={opt.value} className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={form.requirements.includes(opt.value)}
                  onCheckedChange={() => toggleArrayItem("requirements", opt.value)}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">조건 참고사항</label>
          <Input
            value={form.requirement_notes}
            onChange={(e) => update("requirement_notes", e.target.value)}
          />
        </div>

        <label className="flex items-center gap-2 text-sm">
          <Checkbox
            checked={form.is_student_only}
            onCheckedChange={(v) => update("is_student_only", !!v)}
          />
          학생 전용
        </label>
      </fieldset>

      {/* Timing */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">기간</legend>

        <div>
          <label className="mb-1 block text-sm font-medium">종료일</label>
          <Input
            type="date"
            value={form.expiry_date}
            onChange={(e) => update("expiry_date", e.target.value)}
          />
        </div>

        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={form.is_ongoing}
              onCheckedChange={(v) => update("is_ongoing", !!v)}
            />
            상시 진행
          </label>
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={form.is_first_come_first_served}
              onCheckedChange={(v) => update("is_first_come_first_served", !!v)}
            />
            선착순
          </label>
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={form.featured}
              onCheckedChange={(v) => update("featured", !!v)}
            />
            Featured
          </label>
        </div>
      </fieldset>

      {/* Risk */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">리스크</legend>

        <div>
          <label className="mb-1 block text-sm font-medium">리스크 수준</label>
          <Select value={form.risk_level} onValueChange={(v) => update("risk_level", v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="low">낮음</SelectItem>
              <SelectItem value="medium">보통</SelectItem>
              <SelectItem value="high">높음</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">리스크 안내</label>
          <Input
            value={form.risk_note}
            onChange={(e) => update("risk_note", e.target.value)}
          />
        </div>
      </fieldset>

      {/* Guides (JSON) */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">가이드</legend>

        <div>
          <label className="mb-1 block text-sm font-medium">
            실행 가이드 (JSON)
          </label>
          <textarea
            className="w-full rounded-lg border bg-background px-3 py-2 text-sm font-mono min-h-[120px] focus:outline-none focus:ring-2 focus:ring-ring"
            value={form.execution_steps_json}
            onChange={(e) => update("execution_steps_json", e.target.value)}
            placeholder='[{"step":1,"title":"가입","description":"사이트 접속 후 회원가입"}]'
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            자동결제 방지 (JSON, 선택)
          </label>
          <textarea
            className="w-full rounded-lg border bg-background px-3 py-2 text-sm font-mono min-h-[80px] focus:outline-none focus:ring-2 focus:ring-ring"
            value={form.cancellation_guide_json}
            onChange={(e) => update("cancellation_guide_json", e.target.value)}
            placeholder='{"location":"설정 > 구독","recommendedTiming":"만료 3일 전"}'
          />
        </div>
      </fieldset>

      {/* Tags */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">태그</legend>
        <div>
          <label className="mb-1 block text-sm font-medium">태그 (쉼표 구분)</label>
          <Input
            value={form.tags}
            onChange={(e) => update("tags", e.target.value)}
            placeholder="AI, 무료체험, 학생"
          />
        </div>
      </fieldset>

      {/* Submit */}
      <div className="flex gap-3 pt-4">
        <Button type="submit" disabled={saving}>
          {saving ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}
          {mode === "create" ? "등록" : "수정"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          취소
        </Button>
      </div>
    </form>
  );
}
