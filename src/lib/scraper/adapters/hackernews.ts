import type { ScrapedPost, ScraperAdapter } from "../types";

// HN Algolia API — 무료, 인증 불필요
const BASE_URL = "https://hn.algolia.com/api/v1";

const SEARCH_QUERIES = [
  "free trial",
  "free credits",
  "launch discount",
  "promo code",
  "student discount",
  "free tier",
];

interface HNHit {
  objectID: string;
  title: string;
  url: string;
  author: string;
  points: number;
  num_comments: number;
  created_at: string;
  story_text: string | null;
}

async function searchHN(query: string): Promise<ScrapedPost[]> {
  // 최근 7일 내 포스트만
  const numericFilters = `created_at_i>${Math.floor(Date.now() / 1000) - 7 * 24 * 60 * 60}`;
  const url = `${BASE_URL}/search?query=${encodeURIComponent(query)}&tags=story&numericFilters=${encodeURIComponent(numericFilters)}&hitsPerPage=20`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HN Algolia fetch failed: ${response.status}`);
  }

  const json = await response.json();
  const hits: HNHit[] = json.hits ?? [];

  return hits
    .filter((hit) => hit.points >= 5)
    .map((hit) => ({
      source: "hacker_news" as const,
      sourceId: hit.objectID,
      sourceUrl: `https://news.ycombinator.com/item?id=${hit.objectID}`,
      title: hit.title || "",
      content: hit.story_text || `[Link: ${hit.url || ""}]`,
      author: hit.author || "",
      score: hit.points,
      commentCount: hit.num_comments,
      createdAt: hit.created_at,
    }));
}

export const hackerNewsScraper: ScraperAdapter = {
  source: "hacker_news",
  async scrape(): Promise<ScrapedPost[]> {
    const seen = new Set<string>();
    const results: ScrapedPost[] = [];

    for (const query of SEARCH_QUERIES) {
      try {
        const posts = await searchHN(query);
        for (const post of posts) {
          if (!seen.has(post.sourceId)) {
            seen.add(post.sourceId);
            results.push(post);
          }
        }
      } catch (err) {
        console.warn(
          `HN search "${query}" failed:`,
          err instanceof Error ? err.message : String(err)
        );
      }

      // Rate limit
      await new Promise((r) => setTimeout(r, 500));
    }

    return results;
  },
};
