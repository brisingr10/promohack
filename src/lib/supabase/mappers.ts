import type { Promotion } from "@/types/promotion";

// Supabase DB row 타입 (snake_case)
export interface DBPromotion {
  id: string;
  slug: string;
  service_name: string;
  service_name_ko: string | null;
  logo_url: string;
  category: string;
  url: string;
  benefit_type: string;
  benefit_description: string;
  benefit_estimated_value_krw: number | null;
  benefit_duration: string | null;
  target_audience: string[];
  is_student_only: boolean;
  region_restriction: string | null;
  korea_status: string;
  korea_status_note: string | null;
  expiry_date: string | null;
  is_first_come_first_served: boolean;
  is_ongoing: boolean;
  requirements: string[];
  requirement_notes: string | null;
  risk_level: string;
  risk_note: string | null;
  execution_steps: unknown;
  cancellation_guide: unknown;
  last_verified_date: string;
  success_count: number;
  tags: string[];
  featured: boolean;
  status: string;
  source: string;
  source_url: string | null;
  source_id: string | null;
  created_at: string;
  updated_at: string;
  published_at: string | null;
}

/** DB row → 프론트엔드 Promotion 타입 변환 */
export function dbToPromotion(row: DBPromotion): Promotion {
  return {
    id: row.slug,
    serviceName: row.service_name,
    serviceNameKo: row.service_name_ko ?? undefined,
    logoUrl: row.logo_url,
    category: row.category as Promotion["category"],
    url: row.url,
    benefit: {
      type: row.benefit_type as Promotion["benefit"]["type"],
      description: row.benefit_description,
      estimatedValueKRW: row.benefit_estimated_value_krw ?? undefined,
      duration: row.benefit_duration ?? undefined,
    },
    targetAudience: row.target_audience as Promotion["targetAudience"],
    isStudentOnly: row.is_student_only,
    regionRestriction: row.region_restriction ?? undefined,
    koreaStatus: row.korea_status as Promotion["koreaStatus"],
    koreaStatusNote: row.korea_status_note ?? undefined,
    expiryDate: row.expiry_date ?? undefined,
    isFirstComeFirstServed: row.is_first_come_first_served,
    isOngoing: row.is_ongoing,
    requirements: row.requirements as Promotion["requirements"],
    requirementNotes: row.requirement_notes ?? undefined,
    riskLevel: row.risk_level as Promotion["riskLevel"],
    riskNote: row.risk_note ?? undefined,
    executionSteps: row.execution_steps as Promotion["executionSteps"],
    cancellationGuide: row.cancellation_guide as Promotion["cancellationGuide"],
    lastVerifiedDate: row.last_verified_date,
    successCount: row.success_count,
    tags: row.tags,
    createdAt: row.created_at,
    featured: row.featured,
  };
}

/** 프론트엔드 Promotion → DB insert용 객체 변환 */
export function promotionToDb(promo: Promotion) {
  return {
    slug: promo.id,
    service_name: promo.serviceName,
    service_name_ko: promo.serviceNameKo ?? null,
    logo_url: promo.logoUrl,
    category: promo.category,
    url: promo.url,
    benefit_type: promo.benefit.type,
    benefit_description: promo.benefit.description,
    benefit_estimated_value_krw: promo.benefit.estimatedValueKRW ?? null,
    benefit_duration: promo.benefit.duration ?? null,
    target_audience: promo.targetAudience,
    is_student_only: promo.isStudentOnly,
    korea_status: promo.koreaStatus,
    korea_status_note: promo.koreaStatusNote ?? null,
    expiry_date: promo.expiryDate ?? null,
    is_first_come_first_served: promo.isFirstComeFirstServed,
    is_ongoing: promo.isOngoing,
    requirements: promo.requirements,
    requirement_notes: promo.requirementNotes ?? null,
    risk_level: promo.riskLevel,
    risk_note: promo.riskNote ?? null,
    execution_steps: promo.executionSteps,
    cancellation_guide: promo.cancellationGuide ?? null,
    last_verified_date: promo.lastVerifiedDate,
    success_count: promo.successCount,
    tags: promo.tags,
    featured: promo.featured,
    created_at: promo.createdAt,
  };
}
