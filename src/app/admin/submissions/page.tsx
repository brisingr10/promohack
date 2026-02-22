"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Inbox, ExternalLink } from "lucide-react";

interface Submission {
  id: string;
  service_name: string;
  url: string | null;
  benefit_description: string | null;
  additional_info: string | null;
  status: string;
  created_at: string;
}

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    loadSubmissions();
  }, []);

  async function loadSubmissions() {
    setLoading(true);
    const { data } = await supabase
      .from("user_submissions")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);
    setSubmissions((data as Submission[]) || []);
    setLoading(false);
  }

  async function handleStatus(id: string, status: string) {
    await supabase
      .from("user_submissions")
      .update({ status })
      .eq("id", id);
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">사용자 제보</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        사용자들이 제보한 딜 정보
      </p>

      {loading ? (
        <p className="mt-8 text-muted-foreground">로딩 중...</p>
      ) : submissions.length === 0 ? (
        <div className="mt-12 text-center">
          <Inbox className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">
            아직 제보가 없습니다
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {submissions.map((sub) => (
            <div
              key={sub.id}
              className="rounded-xl border bg-white p-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">{sub.service_name}</p>
                  {sub.benefit_description && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {sub.benefit_description}
                    </p>
                  )}
                  {sub.additional_info && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {sub.additional_info}
                    </p>
                  )}
                  {sub.url && (
                    <a
                      href={sub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs text-blue-600"
                    >
                      {sub.url}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="secondary"
                    className={
                      sub.status === "pending"
                        ? "bg-amber-100 text-amber-700"
                        : sub.status === "processed"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-red-100 text-red-700"
                    }
                  >
                    {sub.status === "pending"
                      ? "대기"
                      : sub.status === "processed"
                        ? "처리됨"
                        : "거절"}
                  </Badge>
                  {sub.status === "pending" && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleStatus(sub.id, "processed")
                        }
                      >
                        처리
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600"
                        onClick={() =>
                          handleStatus(sub.id, "rejected")
                        }
                      >
                        거절
                      </Button>
                    </>
                  )}
                </div>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {new Date(sub.created_at).toLocaleString("ko-KR")}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
