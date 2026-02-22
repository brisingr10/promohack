import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { runScrapingPipeline } from "@/lib/scraper/pipeline";

export async function POST() {
  // Admin 인증 확인
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile) {
    return NextResponse.json({ error: "Not an admin" }, { status: 403 });
  }

  try {
    const result = await runScrapingPipeline();
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
