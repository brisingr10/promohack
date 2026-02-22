import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { dbToPromotion, type DBPromotion } from "@/lib/supabase/mappers";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const params = request.nextUrl.searchParams;

  let query = supabase
    .from("promotions")
    .select("*", { count: "exact" })
    .eq("status", "approved");

  // 필터
  if (params.get("koreaAvailable") === "true") {
    query = query.eq("korea_status", "available");
  }
  if (params.get("noCardRequired") === "true") {
    query = query.not("requirements", "cs", "{card}");
  }
  if (params.get("noVpnRequired") === "true") {
    query = query.not("requirements", "cs", "{vpn}");
  }
  if (params.get("studentEligible") === "true") {
    query = query.contains("target_audience", ["student"]);
  }
  if (params.get("lowRisk") === "true") {
    query = query.eq("risk_level", "low");
  }
  if (params.get("category")) {
    query = query.eq("category", params.get("category"));
  }
  if (params.get("q")) {
    const q = `%${params.get("q")}%`;
    query = query.or(
      `service_name.ilike.${q},service_name_ko.ilike.${q},benefit_description.ilike.${q}`
    );
  }

  // 페이지네이션
  const page = parseInt(params.get("page") || "1");
  const limit = Math.min(parseInt(params.get("limit") || "20"), 50);
  const from = (page - 1) * limit;

  query = query
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false })
    .range(from, from + limit - 1);

  const { data, error, count } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const promotions = (data as DBPromotion[]).map(dbToPromotion);

  return NextResponse.json({
    data: promotions,
    total: count,
    page,
    limit,
  });
}
