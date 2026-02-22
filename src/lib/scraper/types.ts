export interface ScrapedPost {
  source: "reddit" | "product_hunt" | "hacker_news";
  sourceId: string;
  sourceUrl: string;
  title: string;
  content: string;
  author: string;
  score: number;
  commentCount: number;
  createdAt: string;
}

export interface ScraperAdapter {
  source: ScrapedPost["source"];
  scrape(): Promise<ScrapedPost[]>;
}

export interface ScrapeRunResult {
  source: string;
  totalFound: number;
  newItems: number;
  dealsDetected: number;
  errors: string[];
}
