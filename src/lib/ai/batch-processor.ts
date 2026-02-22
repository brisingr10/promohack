import { createAdminClient } from "@/lib/supabase/admin";
import { detectDeal } from "./deal-detector";
import { extractDeal, type DealExtraction } from "./deal-extractor";

const CONCURRENCY = 5;
const DETECTION_CONFIDENCE_THRESHOLD = 0.6;

/** slug 생성: 서비스명을 URL-safe로 변환 */
function generateSlug(serviceName: string): string {
  return serviceName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .substring(0, 60);
}

/** DealExtraction → DB promotions 테이블 insert용 객체 변환 */
function mapExtractionToDbRow(extraction: DealExtraction) {
  const slug = generateSlug(extraction.serviceName) + "-" + Date.now().toString(36);

  return {
    slug,
    service_name: extraction.serviceName,
    service_name_ko: extraction.serviceNameKo,
    logo_url: "/logos/default.svg",
    category: extraction.category,
    url: extraction.url,
    benefit_type: extraction.benefit.type,
    benefit_description: extraction.benefit.description,
    benefit_estimated_value_krw: extraction.benefit.estimatedValueKRW,
    benefit_duration: extraction.benefit.duration,
    target_audience: extraction.targetAudience,
    is_student_only: extraction.isStudentOnly,
    korea_status: extraction.koreaStatus,
    korea_status_note: extraction.koreaStatusNote,
    expiry_date: extraction.expiryDate,
    is_first_come_first_served: extraction.isFirstComeFirstServed,
    is_ongoing: extraction.isOngoing,
    requirements: extraction.requirements,
    requirement_notes: extraction.requirementNotes,
    risk_level: extraction.riskLevel,
    risk_note: extraction.riskNote,
    execution_steps: extraction.executionSteps,
    cancellation_guide: extraction.cancellationGuide,
    last_verified_date: new Date().toISOString().split("T")[0],
    success_count: 0,
    tags: extraction.tags,
    featured: false,
    status: "pending_review" as const,
  };
}

/** 새 아이템 AI 분석 실행 (scrape_run 단위) */
export async function analyzeNewItems(runId: string): Promise<number> {
  const supabase = createAdminClient();
  let dealsDetected = 0;

  // Stage 1: Deal 감지 (Haiku — 저렴)
  const { data: items } = await supabase
    .from("scraped_items")
    .select("*")
    .eq("scrape_run_id", runId)
    .eq("pipeline_stage", "scraped");

  if (!items || items.length === 0) return 0;

  // 배치 처리 (동시 5건)
  for (let i = 0; i < items.length; i += CONCURRENCY) {
    const batch = items.slice(i, i + CONCURRENCY);

    const results = await Promise.allSettled(
      batch.map((item) =>
        detectDeal({
          title: item.title,
          content: item.content || "",
          source: item.source,
          sourceUrl: item.source_url,
        })
      )
    );

    for (let j = 0; j < batch.length; j++) {
      const result = results[j];
      const item = batch[j];

      if (result.status === "fulfilled") {
        await supabase
          .from("scraped_items")
          .update({
            ai_is_deal: result.value.isDeal,
            ai_confidence: result.value.confidence,
            ai_analysis: result.value,
            pipeline_stage: "ai_analyzed",
            processed_at: new Date().toISOString(),
          })
          .eq("id", item.id);
      } else {
        console.error(
          `Deal detection failed for ${item.source_id}:`,
          result.reason
        );
      }
    }
  }

  // Stage 2: 확인된 딜만 전체 추출 (Sonnet — 고품질)
  const { data: confirmedDeals } = await supabase
    .from("scraped_items")
    .select("*")
    .eq("scrape_run_id", runId)
    .eq("ai_is_deal", true)
    .gte("ai_confidence", DETECTION_CONFIDENCE_THRESHOLD);

  if (!confirmedDeals || confirmedDeals.length === 0) return 0;

  for (const item of confirmedDeals) {
    try {
      const extraction = await extractDeal({
        title: item.title,
        content: item.content || "",
        sourceUrl: item.source_url,
      });

      const dbRow = mapExtractionToDbRow(extraction);

      const { data: promotion } = await supabase
        .from("promotions")
        .insert({
          ...dbRow,
          source: item.source,
          source_url: item.source_url,
          source_id: item.source_id,
        })
        .select("id")
        .single();

      if (promotion) {
        await supabase
          .from("scraped_items")
          .update({
            pipeline_stage: "pending_review",
            promotion_id: promotion.id,
          })
          .eq("id", item.id);

        dealsDetected++;
      }
    } catch (err) {
      console.error(
        `Deal extraction failed for ${item.source_id}:`,
        err instanceof Error ? err.message : String(err)
      );
    }
  }

  return dealsDetected;
}
