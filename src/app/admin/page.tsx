import { createClient } from "@/lib/supabase/server";
import {
  Megaphone,
  GitPullRequest,
  Clock,
  Inbox,
} from "lucide-react";

async function getStats() {
  const supabase = await createClient();

  const [
    { count: totalApproved },
    { count: pendingReview },
    { count: expiringCount },
    { count: submissionsCount },
  ] = await Promise.all([
    supabase
      .from("promotions")
      .select("*", { count: "exact", head: true })
      .eq("status", "approved"),
    supabase
      .from("promotions")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending_review"),
    supabase
      .from("promotions")
      .select("*", { count: "exact", head: true })
      .eq("status", "approved")
      .not("expiry_date", "is", null)
      .lte(
        "expiry_date",
        new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0]
      )
      .gte("expiry_date", new Date().toISOString().split("T")[0]),
    supabase
      .from("user_submissions")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
  ]);

  return {
    totalApproved: totalApproved || 0,
    pendingReview: pendingReview || 0,
    expiringCount: expiringCount || 0,
    submissionsCount: submissionsCount || 0,
  };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const cards = [
    {
      label: "게시된 프로모션",
      value: stats.totalApproved,
      icon: Megaphone,
      color: "text-blue-600 bg-blue-50",
    },
    {
      label: "리뷰 대기",
      value: stats.pendingReview,
      icon: GitPullRequest,
      color: "text-amber-600 bg-amber-50",
      urgent: stats.pendingReview > 0,
    },
    {
      label: "7일 내 만료",
      value: stats.expiringCount,
      icon: Clock,
      color: "text-rose-600 bg-rose-50",
    },
    {
      label: "사용자 제보",
      value: stats.submissionsCount,
      icon: Inbox,
      color: "text-emerald-600 bg-emerald-50",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">대시보드</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        PromoHack 운영 현황
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-xl border bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {card.label}
                </span>
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.color}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-2 text-3xl font-bold">
                {card.value}
                {card.urgent && (
                  <span className="ml-2 inline-block h-2 w-2 rounded-full bg-amber-500" />
                )}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
