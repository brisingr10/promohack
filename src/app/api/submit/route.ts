import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { serviceName, url, benefitDescription, additionalInfo } = body;

    if (!serviceName || typeof serviceName !== "string") {
      return NextResponse.json(
        { error: "서비스명은 필수입니다" },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const { error } = await supabase.from("user_submissions").insert({
      service_name: serviceName.trim(),
      url: url?.trim() || null,
      benefit_description: benefitDescription?.trim() || null,
      additional_info: additionalInfo?.trim() || null,
      status: "pending",
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
