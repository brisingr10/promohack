import type { ScrapedPost, ScraperAdapter } from "../types";

const SUBREDDITS = [
  { name: "deals", minScore: 10 },
  { name: "freebies", minScore: 5 },
  { name: "SaaS", minScore: 3 },
  { name: "startups", minScore: 3 },
  { name: "AppHookup", minScore: 5 },
  { name: "eFreebies", minScore: 3 },
];

const MAX_AGE_HOURS = 48;
const USER_AGENT = "PromoHack/1.0 (deal aggregator)";

interface RedditPost {
  data: {
    id: string;
    permalink: string;
    title: string;
    selftext: string;
    author: string;
    score: number;
    num_comments: number;
    created_utc: number;
    url: string;
    is_self: boolean;
    link_flair_text?: string;
  };
}

async function scrapeSubreddit(
  subreddit: string,
  minScore: number
): Promise<ScrapedPost[]> {
  const url = `https://www.reddit.com/r/${subreddit}/new.json?limit=50`;

  const response = await fetch(url, {
    headers: { "User-Agent": USER_AGENT },
  });

  if (!response.ok) {
    throw new Error(
      `Reddit r/${subreddit} fetch failed: ${response.status}`
    );
  }

  const json = await response.json();
  const posts: RedditPost[] = json.data?.children ?? [];

  const cutoff = Date.now() - MAX_AGE_HOURS * 60 * 60 * 1000;

  return posts
    .filter((post) => {
      const postTime = post.data.created_utc * 1000;
      return postTime > cutoff && post.data.score >= minScore;
    })
    .map((post) => ({
      source: "reddit" as const,
      sourceId: post.data.id,
      sourceUrl: `https://reddit.com${post.data.permalink}`,
      title: post.data.title,
      content: post.data.selftext || `[Link: ${post.data.url}]`,
      author: post.data.author,
      score: post.data.score,
      commentCount: post.data.num_comments,
      createdAt: new Date(post.data.created_utc * 1000).toISOString(),
    }));
}

export const redditScraper: ScraperAdapter = {
  source: "reddit",
  async scrape(): Promise<ScrapedPost[]> {
    const results: ScrapedPost[] = [];
    const errors: string[] = [];

    for (const sub of SUBREDDITS) {
      try {
        const posts = await scrapeSubreddit(sub.name, sub.minScore);
        results.push(...posts);
      } catch (err) {
        errors.push(
          `r/${sub.name}: ${err instanceof Error ? err.message : String(err)}`
        );
      }

      // Rate limit: 1초 대기 (Reddit anonymous rate limit ~60 req/min)
      await new Promise((r) => setTimeout(r, 1000));
    }

    if (errors.length > 0) {
      console.warn("Reddit scraper warnings:", errors);
    }

    return results;
  },
};
