"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bot, Play, RefreshCw } from "lucide-react";

interface ScrapeRun {
  id: string;
  source: string;
  started_at: string;
  completed_at: string | null;
  status: string;
  items_found: number;
  items_new: number;
  items_analyzed: number;
  error_message: string | null;
}

export default function ScraperPage() {
  const [runs, setRuns] = useState<ScrapeRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [triggering, setTriggering] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    loadRuns();
  }, []);

  async function loadRuns() {
    setLoading(true);
    const { data } = await supabase
      .from("scrape_runs")
      .select("*")
      .order("started_at", { ascending: false })
      .limit(20);
    setRuns((data as ScrapeRun[]) || []);
    setLoading(false);
  }

  async function triggerScrape() {
    setTriggering(true);
    try {
      const res = await fetch("/api/admin/scrape/trigger", {
        method: "POST",
      });
      const result = await res.json();
      if (result.error) {
        alert(`오류: ${result.error}`);
      } else {
        alert(
          `완료! ${result.totalFound}건 수집, ${result.newItems}건 신규, ${result.dealsDetected}건 딜 감지`
        );
        loadRuns();
      }
    } catch {
      alert("스크래핑 실행 중 오류가 발생했습니다");
    }
    setTriggering(false);
  }

  const statusColor: Record<string, string> = {
    completed: "bg-emerald-100 text-emerald-700",
    running: "bg-blue-100 text-blue-700",
    failed: "bg-red-100 text-red-700",
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">스크래퍼</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Reddit, Hacker News, Product Hunt 수집 현황
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={loadRuns}>
            <RefreshCw className="mr-2 h-4 w-4" />
            새로고침
          </Button>
          <Button onClick={triggerScrape} disabled={triggering}>
            <Play className="mr-2 h-4 w-4" />
            {triggering ? "실행 중..." : "수동 실행"}
          </Button>
        </div>
      </div>

      {loading ? (
        <p className="mt-8 text-muted-foreground">로딩 중...</p>
      ) : runs.length === 0 ? (
        <div className="mt-12 text-center">
          <Bot className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">
            아직 스크래핑 기록이 없습니다
          </p>
        </div>
      ) : (
        <div className="mt-6 rounded-xl border bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="px-4 py-3 text-left font-medium">
                  시작 시간
                </th>
                <th className="px-4 py-3 text-left font-medium">
                  상태
                </th>
                <th className="px-4 py-3 text-right font-medium">
                  수집
                </th>
                <th className="px-4 py-3 text-right font-medium">
                  신규
                </th>
                <th className="px-4 py-3 text-right font-medium">
                  딜 감지
                </th>
                <th className="px-4 py-3 text-left font-medium">
                  오류
                </th>
              </tr>
            </thead>
            <tbody>
              {runs.map((run) => (
                <tr
                  key={run.id}
                  className="border-b last:border-0"
                >
                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(run.started_at).toLocaleString(
                      "ko-KR"
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant="secondary"
                      className={
                        statusColor[run.status] || ""
                      }
                    >
                      {run.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right font-mono">
                    {run.items_found}
                  </td>
                  <td className="px-4 py-3 text-right font-mono">
                    {run.items_new}
                  </td>
                  <td className="px-4 py-3 text-right font-mono">
                    {run.items_analyzed}
                  </td>
                  <td className="px-4 py-3 text-xs text-red-600 max-w-xs truncate">
                    {run.error_message || "-"}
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
