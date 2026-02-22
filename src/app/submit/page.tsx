"use client";

import { MessageSquarePlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Star, User } from "lucide-react";

const mockReviews = [
  {
    id: 1,
    user: "김**",
    service: "ChatGPT Plus",
    content: "한국 체크카드로 결제 잘 됐습니다. 가이드대로 따라하니 5분 만에 완료!",
    date: "2026-02-20",
    success: true,
  },
  {
    id: 2,
    user: "이**",
    service: "GitHub Student Pack",
    content: "영문 재학증명서 제출하고 3일 만에 승인받았어요. Copilot 무료로 쓸 수 있어서 최고!",
    date: "2026-02-18",
    success: true,
  },
  {
    id: 3,
    user: "박**",
    service: "Notion Education",
    content: ".ac.kr 이메일로 바로 인증됐습니다. 별도 서류 없이 이메일만으로 가능해요.",
    date: "2026-02-15",
    success: true,
  },
];

export default function SubmitPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100">
          <MessageSquarePlus className="h-5 w-5 text-violet-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            제보하기 & 후기
          </h1>
          <p className="text-sm text-muted-foreground">
            새로운 혜택을 알려주시거나 성공 후기를 남겨주세요
          </p>
        </div>
      </div>

      <Tabs defaultValue="submit" className="mt-8">
        <TabsList>
          <TabsTrigger value="submit">혜택 제보</TabsTrigger>
          <TabsTrigger value="reviews">성공 후기</TabsTrigger>
        </TabsList>

        <TabsContent value="submit" className="mt-6">
          <Card className="mx-auto max-w-lg">
            <CardContent className="space-y-4 p-6">
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  서비스명
                </label>
                <Input placeholder="예: ChatGPT, Notion, Coursera..." />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  혜택 설명
                </label>
                <Input placeholder="예: Pro 플랜 1개월 무료 체험" />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  카테고리
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="카테고리 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ai-saas">AI·SaaS</SelectItem>
                    <SelectItem value="education">교육</SelectItem>
                    <SelectItem value="ott">구독(OTT)</SelectItem>
                    <SelectItem value="shopping">쇼핑</SelectItem>
                    <SelectItem value="finance">금융 혜택</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  한국 가능 여부
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">가능</SelectItem>
                    <SelectItem value="conditional">조건부</SelectItem>
                    <SelectItem value="unavailable">불가</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  링크 (선택)
                </label>
                <Input placeholder="https://..." />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  추가 정보 (선택)
                </label>
                <textarea
                  className="w-full rounded-lg border bg-background px-3 py-2 text-sm min-h-[100px] focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="한국에서 직접 해보신 경험이나 팁을 알려주세요..."
                />
              </div>

              <Button disabled className="w-full">
                제보하기
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                곧 오픈 예정입니다!
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="mt-6">
          <div className="mx-auto max-w-lg space-y-4">
            {mockReviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100">
                        <User className="h-4 w-4 text-slate-500" />
                      </div>
                      <div>
                        <span className="text-sm font-medium">
                          {review.user}
                        </span>
                        <span className="ml-2 text-xs text-muted-foreground">
                          {review.date}
                        </span>
                      </div>
                    </div>
                    {review.success && (
                      <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 text-xs">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        성공
                      </Badge>
                    )}
                  </div>
                  <div className="mt-2">
                    <Badge variant="outline" className="text-xs mb-2">
                      {review.service}
                    </Badge>
                    <p className="text-sm text-muted-foreground">
                      {review.content}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
