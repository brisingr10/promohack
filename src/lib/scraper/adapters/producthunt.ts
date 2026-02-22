import * as cheerio from "cheerio";
import type { ScrapedPost, ScraperAdapter } from "../types";

// Product Hunt — 공개 페이지 파싱
// 오늘의 인기 제품에서 free/trial/credit 키워드 필터링

const DEAL_KEYWORDS = [
  "free",
  "trial",
  "credit",
  "discount",
  "launch",
  "lifetime",
  "deal",
  "promo",
  "beta",
];

async function scrapeProductHuntToday(): Promise<ScrapedPost[]> {
  const url = "https://www.producthunt.com";

  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept: "text/html",
    },
  });

  if (!response.ok) {
    throw new Error(`Product Hunt fetch failed: ${response.status}`);
  }

  const html = await response.text();
  const $ = cheerio.load(html);

  const results: ScrapedPost[] = [];

  // PH의 구조가 변경될 수 있으므로 JSON-LD나 meta 태그에서 추출 시도
  // 기본적으로 og:title, 링크 등을 파싱
  $('a[href*="/posts/"]').each((_, el) => {
    const $el = $(el);
    const href = $el.attr("href") || "";
    const title = $el.text().trim();

    if (!title || title.length < 5) return;

    // slug 추출
    const slugMatch = href.match(/\/posts\/([^/?]+)/);
    if (!slugMatch) return;

    const slug = slugMatch[1];
    const fullUrl = `https://www.producthunt.com${href}`;

    // 키워드 매칭
    const titleLower = title.toLowerCase();
    const hasKeyword = DEAL_KEYWORDS.some((kw) => titleLower.includes(kw));

    if (hasKeyword) {
      results.push({
        source: "product_hunt",
        sourceId: slug,
        sourceUrl: fullUrl,
        title,
        content: "",
        author: "",
        score: 0,
        commentCount: 0,
        createdAt: new Date().toISOString(),
      });
    }
  });

  // 중복 제거
  const seen = new Set<string>();
  return results.filter((r) => {
    if (seen.has(r.sourceId)) return false;
    seen.add(r.sourceId);
    return true;
  });
}

export const productHuntScraper: ScraperAdapter = {
  source: "product_hunt",
  async scrape(): Promise<ScrapedPost[]> {
    try {
      return await scrapeProductHuntToday();
    } catch (err) {
      console.warn(
        "Product Hunt scraper failed:",
        err instanceof Error ? err.message : String(err)
      );
      return [];
    }
  },
};
