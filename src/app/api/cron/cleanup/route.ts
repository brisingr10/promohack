import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: NextRequest) {
  // Vercel Cron 인증
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();
  const today = new Date().toISOString().split("T")[0];

  // 1. 만료된 프로모션 상태 업데이트
  const { count: expiredCount } = await supabase
    .from("promotions")
    .update({ status: "expired" })
    .lt("expiry_date", today)
    .eq("status", "approved")
    .eq("is_ongoing", false);

  // 2. 30일 이상 된 rejected 스크래핑 아이템 삭제
  const thirtyDaysAgo = new Date(
    Date.now() - 30 * 24 * 60 * 60 * 1000
  ).toISOString();

  const { count: cleanedCount } = await supabase
    .from("scraped_items")
    .delete()
    .eq("pipeline_stage", "rejected")
    .lt("created_at", thirtyDaysAgo);

  // 3. 90일 이상 된 스크래핑 실행 기록 삭제
  const ninetyDaysAgo = new Date(
    Date.now() - 90 * 24 * 60 * 60 * 1000
  ).toISOString();

  await supabase
    .from("scrape_runs")
    .delete()
    .lt("started_at", ninetyDaysAgo);

  return NextResponse.json({
    success: true,
    expired: expiredCount || 0,
    cleaned: cleanedCount || 0,
  });
}
