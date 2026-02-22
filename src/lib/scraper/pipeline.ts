import { createAdminClient } from "@/lib/supabase/admin";
import { redditScraper } from "./adapters/reddit";
import { hackerNewsScraper } from "./adapters/hackernews";
import { productHuntScraper } from "./adapters/producthunt";
import { analyzeNewItems } from "@/lib/ai/batch-processor";
import type { ScrapedPost, ScrapeRunResult } from "./types";

const adapters = [redditScraper, hackerNewsScraper, productHuntScraper];

/** 중복 제거: 이미 scraped_items에 있는 소스 ID 제외 */
async function deduplicatePosts(
  posts: ScrapedPost[]
): Promise<ScrapedPost[]> {
  if (posts.length === 0) return [];

  const supabase = createAdminClient();

  // 소스별로 기존 ID 조회
  const sourceGroups = new Map<string, string[]>();
  for (const post of posts) {
    const ids = sourceGroups.get(post.source) || [];
    ids.push(post.sourceId);
    sourceGroups.set(post.source, ids);
  }

  const existingIds = new Set<string>();

  for (const [source, ids] of sourceGroups) {
    const { data } = await supabase
      .from("scraped_items")
      .select("source_id")
      .eq("source", source)
      .in("source_id", ids);

    if (data) {
      for (const row of data) {
        existingIds.add(`${source}:${row.source_id}`);
      }
    }
  }

  return posts.filter(
    (p) => !existingIds.has(`${p.source}:${p.sourceId}`)
  );
}

/** 전체 스크래핑 파이프라인 실행 */
export async function runScrapingPipeline(): Promise<ScrapeRunResult> {
  const supabase = createAdminClient();
  const errors: string[] = [];

  // 1. scrape_run 기록 시작
  const { data: run } = await supabase
    .from("scrape_runs")
    .insert({
      source: "reddit", // 대표 소스 (all이 없으므로)
      status: "running",
    })
    .select()
    .single();

  const runId = run?.id;

  try {
    // 2. 모든 소스 병렬 스크래핑
    const results = await Promise.allSettled(
      adapters.map((adapter) => adapter.scrape())
    );

    const allPosts: ScrapedPost[] = [];
    for (const result of results) {
      if (result.status === "fulfilled") {
        allPosts.push(...result.value);
      } else {
        errors.push(result.reason?.message || "Unknown scraper error");
      }
    }

    // 3. 중복 제거
    const newPosts = await deduplicatePosts(allPosts);

    // 4. scraped_items에 저장
    if (newPosts.length > 0) {
      const { error: insertError } = await supabase
        .from("scraped_items")
        .insert(
          newPosts.map((post) => ({
            scrape_run_id: runId,
            source: post.source,
            source_id: post.sourceId,
            source_url: post.sourceUrl,
            title: post.title,
            content: post.content.substring(0, 10000), // 최대 10K chars
            author: post.author,
            score: post.score,
            comment_count: post.commentCount,
            pipeline_stage: "scraped",
          }))
        );

      if (insertError) {
        errors.push(`Insert error: ${insertError.message}`);
      }
    }

    // 5. AI 분석 실행
    let dealsDetected = 0;
    if (runId && newPosts.length > 0) {
      dealsDetected = await analyzeNewItems(runId);
    }

    // 6. scrape_run 완료
    if (runId) {
      await supabase
        .from("scrape_runs")
        .update({
          status: "completed",
          completed_at: new Date().toISOString(),
          items_found: allPosts.length,
          items_new: newPosts.length,
          items_analyzed: dealsDetected,
          error_message: errors.length > 0 ? errors.join("; ") : null,
        })
        .eq("id", runId);
    }

    return {
      source: "all",
      totalFound: allPosts.length,
      newItems: newPosts.length,
      dealsDetected,
      errors,
    };
  } catch (err) {
    // 실패 시 run 상태 업데이트
    if (runId) {
      await supabase
        .from("scrape_runs")
        .update({
          status: "failed",
          completed_at: new Date().toISOString(),
          error_message:
            err instanceof Error ? err.message : String(err),
        })
        .eq("id", runId);
    }
    throw err;
  }
}
