import { NextRequest, NextResponse } from "next/server";
import { runScrapingPipeline } from "@/lib/scraper/pipeline";

export async function POST(request: NextRequest) {
  // Vercel Cron 인증
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await runScrapingPipeline();
    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (err) {
    console.error("Scrape cron failed:", err);
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
