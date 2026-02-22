import { createClient } from "@/lib/supabase/server";
import { dbToPromotion, type DBPromotion } from "@/lib/supabase/mappers";
import type { Promotion, CategorySlug } from "@/types/promotion";
import type { ActiveFilters } from "@/types/filter";

/** 모든 approved 프로모션 조회 */
export async function getPromotions(): Promise<Promotion[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("promotions")
    .select("*")
    .eq("status", "approved")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data as DBPromotion[]).map(dbToPromotion);
}

/** slug로 단일 프로모션 조회 */
export async function getPromotionBySlug(
  slug: string
): Promise<Promotion | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("promotions")
    .select("*")
    .eq("slug", slug)
    .eq("status", "approved")
    .single();

  if (error) return null;
  return dbToPromotion(data as DBPromotion);
}

/** featured 프로모션 조회 */
export async function getFeaturedPromotions(
  limit = 5
): Promise<Promotion[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("promotions")
    .select("*")
    .eq("status", "approved")
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data as DBPromotion[]).map(dbToPromotion);
}

/** 종료 임박 프로모션 조회 */
export async function getExpiringPromotions(
  withinDays: number
): Promise<Promotion[]> {
  const supabase = await createClient();
  const today = new Date().toISOString().split("T")[0];
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + withinDays);
  const futureDateStr = futureDate.toISOString().split("T")[0];

  const { data, error } = await supabase
    .from("promotions")
    .select("*")
    .eq("status", "approved")
    .not("expiry_date", "is", null)
    .gte("expiry_date", today)
    .lte("expiry_date", futureDateStr)
    .order("expiry_date", { ascending: true });

  if (error) throw error;
  return (data as DBPromotion[]).map(dbToPromotion);
}

/** 최근 등록된 프로모션 조회 */
export async function getRecentPromotions(
  limit = 6
): Promise<Promotion[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("promotions")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data as DBPromotion[]).map(dbToPromotion);
}

/** 카테고리별 프로모션 조회 */
export async function getPromotionsByCategory(
  category: CategorySlug
): Promise<Promotion[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("promotions")
    .select("*")
    .eq("status", "approved")
    .eq("category", category)
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data as DBPromotion[]).map(dbToPromotion);
}

/** 필터 기반 프로모션 검색 (서버 사이드) */
export async function filterPromotionsFromDb(
  filters: ActiveFilters
): Promise<Promotion[]> {
  const supabase = await createClient();

  let query = supabase
    .from("promotions")
    .select("*")
    .eq("status", "approved");

  if (filters.koreaAvailable) {
    query = query.eq("korea_status", "available");
  }
  if (filters.noCardRequired) {
    query = query.not("requirements", "cs", "{card}");
  }
  if (filters.noVpnRequired) {
    query = query.not("requirements", "cs", "{vpn}");
  }
  if (filters.studentEligible) {
    query = query.contains("target_audience", ["student"]);
  }
  if (filters.newUserOnly) {
    query = query.contains("target_audience", ["new_user"]);
  }
  if (filters.lowRisk) {
    query = query.eq("risk_level", "low");
  }
  if (filters.category) {
    query = query.eq("category", filters.category);
  }
  if (filters.searchQuery) {
    const q = `%${filters.searchQuery}%`;
    query = query.or(
      `service_name.ilike.${q},service_name_ko.ilike.${q},benefit_description.ilike.${q}`
    );
  }

  query = query
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });

  const { data, error } = await query;
  if (error) throw error;
  return (data as DBPromotion[]).map(dbToPromotion);
}

/** 관련 프로모션 조회 (같은 카테고리, 자기 제외) */
export async function getRelatedPromotions(
  category: CategorySlug,
  excludeSlug: string,
  limit = 3
): Promise<Promotion[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("promotions")
    .select("*")
    .eq("status", "approved")
    .eq("category", category)
    .neq("slug", excludeSlug)
    .limit(limit);

  if (error) throw error;
  return (data as DBPromotion[]).map(dbToPromotion);
}

/** 카테고리별 프로모션 수 조회 */
export async function getCategoryCounts(): Promise<
  Record<string, number>
> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("promotions")
    .select("category")
    .eq("status", "approved");

  if (error) throw error;

  const counts: Record<string, number> = {};
  for (const row of data) {
    counts[row.category] = (counts[row.category] || 0) + 1;
  }
  return counts;
}
