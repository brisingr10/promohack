"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";

interface PromotionRow {
  id: string;
  slug: string;
  service_name: string;
  category: string;
  benefit_description: string;
  korea_status: string;
  status: string;
  featured: boolean;
  created_at: string;
}

const statusColors: Record<string, string> = {
  approved: "bg-emerald-100 text-emerald-700",
  pending_review: "bg-amber-100 text-amber-700",
  draft: "bg-slate-100 text-slate-600",
  rejected: "bg-red-100 text-red-700",
  expired: "bg-slate-100 text-slate-500",
};

const statusLabels: Record<string, string> = {
  approved: "게시",
  pending_review: "검토 중",
  draft: "초안",
  rejected: "거절됨",
  expired: "만료됨",
};

export default function PromotionsAdminPage() {
  const [promotions, setPromotions] = useState<PromotionRow[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    loadPromotions();
  }, [filter]);

  async function loadPromotions() {
    setLoading(true);
    let query = supabase
      .from("promotions")
      .select(
        "id, slug, service_name, category, benefit_description, korea_status, status, featured, created_at"
      )
      .order("created_at", { ascending: false })
      .limit(100);

    if (filter !== "all") {
      query = query.eq("status", filter);
    }

    const { data } = await query;
    setPromotions((data as PromotionRow[]) || []);
    setLoading(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("정말 삭제하시겠습니까?")) return;
    await supabase.from("promotions").delete().eq("id", id);
    setPromotions((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">프로모션 관리</h1>
        <Link href="/admin/promotions/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            수동 등록
          </Button>
        </Link>
      </div>

      {/* Status filter tabs */}
      <div className="mt-4 flex gap-2">
        {[
          { key: "all", label: "전체" },
          { key: "approved", label: "게시" },
          { key: "pending_review", label: "검토 중" },
          { key: "draft", label: "초안" },
          { key: "rejected", label: "거절됨" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`rounded-full px-3 py-1 text-sm ${
              filter === tab.key
                ? "bg-blue-100 text-blue-700 font-medium"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table */}
      {loading ? (
        <p className="mt-8 text-muted-foreground">로딩 중...</p>
      ) : (
        <div className="mt-6 rounded-xl border bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="px-4 py-3 text-left font-medium">
                  서비스
                </th>
                <th className="px-4 py-3 text-left font-medium">
                  혜택
                </th>
                <th className="px-4 py-3 text-left font-medium">
                  상태
                </th>
                <th className="px-4 py-3 text-left font-medium">
                  한국
                </th>
                <th className="px-4 py-3 text-right font-medium">
                  작업
                </th>
              </tr>
            </thead>
            <tbody>
              {promotions.map((p) => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="px-4 py-3">
                    <p className="font-medium">{p.service_name}</p>
                    <p className="text-xs text-muted-foreground">
                      {p.category}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground max-w-xs truncate">
                    {p.benefit_description}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant="secondary"
                      className={statusColors[p.status] || ""}
                    >
                      {statusLabels[p.status] || p.status}
                    </Badge>
                    {p.featured && (
                      <Badge
                        variant="outline"
                        className="ml-1 text-xs"
                      >
                        Featured
                      </Badge>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant="outline"
                      className={
                        p.korea_status === "available"
                          ? "border-emerald-200 text-emerald-700"
                          : p.korea_status === "conditional"
                            ? "border-amber-200 text-amber-700"
                            : "border-red-200 text-red-700"
                      }
                    >
                      {p.korea_status === "available"
                        ? "가능"
                        : p.korea_status === "conditional"
                          ? "조건부"
                          : "불가"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/promotions/${p.id}/edit`}
                      >
                        <Button size="sm" variant="ghost">
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-red-600"
                        onClick={() => handleDelete(p.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
