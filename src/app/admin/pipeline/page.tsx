"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  XCircle,
  ExternalLink,
  Bot,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface PipelineItem {
  id: string;
  source: string;
  source_url: string;
  title: string;
  content: string;
  ai_confidence: number;
  ai_analysis: Record<string, unknown>;
  pipeline_stage: string;
  created_at: string;
  promotion_id: string | null;
  promotion?: {
    id: string;
    slug: string;
    service_name: string;
    benefit_description: string;
    korea_status: string;
    risk_level: string;
    status: string;
  };
}

export default function PipelinePage() {
  const [items, setItems] = useState<PipelineItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    loadItems();
  }, []);

  async function loadItems() {
    setLoading(true);
    const { data } = await supabase
      .from("scraped_items")
      .select(
        "*, promotion:promotions(id, slug, service_name, benefit_description, korea_status, risk_level, status)"
      )
      .in("pipeline_stage", ["ai_analyzed", "pending_review"])
      .eq("ai_is_deal", true)
      .order("ai_confidence", { ascending: false })
      .limit(50);

    setItems((data as PipelineItem[]) || []);
    setLoading(false);
  }

  async function handleApprove(item: PipelineItem) {
    if (!item.promotion_id) return;

    await supabase
      .from("promotions")
      .update({
        status: "approved",
        published_at: new Date().toISOString(),
      })
      .eq("id", item.promotion_id);

    await supabase
      .from("scraped_items")
      .update({ pipeline_stage: "approved" })
      .eq("id", item.id);

    setItems((prev) => prev.filter((i) => i.id !== item.id));
  }

  async function handleReject(item: PipelineItem) {
    if (item.promotion_id) {
      await supabase
        .from("promotions")
        .update({ status: "rejected" })
        .eq("id", item.promotion_id);
    }

    await supabase
      .from("scraped_items")
      .update({ pipeline_stage: "rejected" })
      .eq("id", item.id);

    setItems((prev) => prev.filter((i) => i.id !== item.id));
  }

  const confidenceColor = (c: number) => {
    if (c >= 0.8) return "bg-emerald-100 text-emerald-700";
    if (c >= 0.6) return "bg-amber-100 text-amber-700";
    return "bg-slate-100 text-slate-600";
  };

  const koreaStatusLabel: Record<string, string> = {
    available: "한국 가능",
    conditional: "조건부",
    unavailable: "불가",
  };

  if (loading) {
    return (
      <div>
        <h1 className="text-2xl font-bold">파이프라인</h1>
        <p className="mt-4 text-muted-foreground">로딩 중...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">파이프라인</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            AI가 찾은 딜 후보 ({items.length}건)
          </p>
        </div>
        <Button variant="outline" onClick={loadItems}>
          새로고침
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="mt-12 text-center">
          <Bot className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">
            리뷰 대기 중인 딜이 없습니다
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {items.map((item) => {
            const isExpanded = expandedId === item.id;

            return (
              <div
                key={item.id}
                className="rounded-xl border bg-white"
              >
                {/* Header Row */}
                <div className="flex items-center gap-4 p-4">
                  <Badge
                    variant="secondary"
                    className={confidenceColor(
                      item.ai_confidence
                    )}
                  >
                    {Math.round(item.ai_confidence * 100)}%
                  </Badge>

                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium text-sm">
                      {item.promotion?.service_name || item.title}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {item.promotion?.benefit_description ||
                        item.title}
                    </p>
                  </div>

                  <Badge variant="outline" className="shrink-0">
                    {item.source}
                  </Badge>

                  {item.promotion && (
                    <Badge
                      variant="outline"
                      className={
                        item.promotion.korea_status === "available"
                          ? "border-emerald-200 text-emerald-700"
                          : item.promotion.korea_status ===
                              "conditional"
                            ? "border-amber-200 text-amber-700"
                            : "border-red-200 text-red-700"
                      }
                    >
                      {koreaStatusLabel[
                        item.promotion.korea_status
                      ] || item.promotion.korea_status}
                    </Badge>
                  )}

                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-emerald-600 hover:bg-emerald-50"
                      onClick={() => handleApprove(item)}
                      disabled={!item.promotion_id}
                    >
                      <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
                      승인
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600 hover:bg-red-50"
                      onClick={() => handleReject(item)}
                    >
                      <XCircle className="mr-1 h-3.5 w-3.5" />
                      거절
                    </Button>
                    <button
                      onClick={() =>
                        setExpandedId(
                          isExpanded ? null : item.id
                        )
                      }
                      className="p-1 text-muted-foreground hover:text-foreground"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="border-t px-4 py-4 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      {/* 원본 포스트 */}
                      <div>
                        <h3 className="text-sm font-semibold mb-2">
                          원본 포스트
                        </h3>
                        <div className="rounded-lg bg-slate-50 p-3 text-sm">
                          <p className="font-medium">
                            {item.title}
                          </p>
                          <p className="mt-2 text-xs text-muted-foreground line-clamp-6 whitespace-pre-wrap">
                            {item.content}
                          </p>
                          <a
                            href={item.source_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"
                          >
                            원본 보기
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>

                      {/* AI 분석 결과 */}
                      <div>
                        <h3 className="text-sm font-semibold mb-2">
                          AI 분석 결과
                        </h3>
                        <div className="rounded-lg bg-blue-50 p-3 text-sm">
                          {item.promotion ? (
                            <div className="space-y-1">
                              <p>
                                <span className="text-muted-foreground">
                                  서비스:
                                </span>{" "}
                                {item.promotion.service_name}
                              </p>
                              <p>
                                <span className="text-muted-foreground">
                                  혜택:
                                </span>{" "}
                                {
                                  item.promotion
                                    .benefit_description
                                }
                              </p>
                              <p>
                                <span className="text-muted-foreground">
                                  한국:
                                </span>{" "}
                                {koreaStatusLabel[
                                  item.promotion.korea_status
                                ] ||
                                  item.promotion
                                    .korea_status}
                              </p>
                              <p>
                                <span className="text-muted-foreground">
                                  리스크:
                                </span>{" "}
                                {item.promotion.risk_level}
                              </p>
                            </div>
                          ) : (
                            <pre className="text-xs overflow-auto whitespace-pre-wrap">
                              {JSON.stringify(
                                item.ai_analysis,
                                null,
                                2
                              )}
                            </pre>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
