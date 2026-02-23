"use client";

import { useState } from "react";
import { MessageSquarePlus, CheckCircle2, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function SubmitPage() {
  const [form, setForm] = useState({
    serviceName: "",
    benefitDescription: "",
    url: "",
    additionalInfo: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.serviceName.trim()) {
      setError("서비스명을 입력해주세요.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "제출에 실패했습니다.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("네트워크 오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
          <MessageSquarePlus className="h-5 w-5 text-accent" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">혜택 제보</h1>
          <p className="text-sm text-muted-foreground">
            새로운 혜택을 알려주세요. 검토 후 사이트에 게시됩니다.
          </p>
        </div>
      </div>

      <div className="mt-8">
        <Card className="mx-auto max-w-lg">
          <CardContent className="p-6">
            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[oklch(0.58_0.14_155)]" />
                <h2 className="mt-4 text-lg font-semibold">제보가 접수되었습니다</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  검토 후 사이트에 게시됩니다. 감사합니다!
                </p>
                <Button
                  className="mt-6"
                  variant="outline"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ serviceName: "", benefitDescription: "", url: "", additionalInfo: "" });
                  }}
                >
                  다른 혜택 제보하기
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    서비스명 *
                  </label>
                  <Input
                    value={form.serviceName}
                    onChange={(e) => setForm((p) => ({ ...p, serviceName: e.target.value }))}
                    placeholder="예: ChatGPT, Notion, Coursera..."
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    혜택 설명
                  </label>
                  <Input
                    value={form.benefitDescription}
                    onChange={(e) => setForm((p) => ({ ...p, benefitDescription: e.target.value }))}
                    placeholder="예: Pro 플랜 1개월 무료 체험"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    링크 (선택)
                  </label>
                  <Input
                    value={form.url}
                    onChange={(e) => setForm((p) => ({ ...p, url: e.target.value }))}
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    추가 정보 (선택)
                  </label>
                  <textarea
                    className="w-full rounded-lg border bg-background px-3 py-2 text-sm min-h-[100px] focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.additionalInfo}
                    onChange={(e) => setForm((p) => ({ ...p, additionalInfo: e.target.value }))}
                    placeholder="한국에서 직접 해보신 경험이나 팁을 알려주세요..."
                  />
                </div>

                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  제보하기
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
