"use client";

import { useState } from "react";
import { promotions } from "@/data/promotions";
import { getExpiringPromotions } from "@/lib/helpers";
import { PromotionGrid } from "@/components/promotion/PromotionGrid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock } from "lucide-react";

export default function ExpiringPage() {
  const [period, setPeriod] = useState("30");

  const expiring7 = getExpiringPromotions(promotions, 7);
  const expiring30 = getExpiringPromotions(promotions, 30);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100">
          <Clock className="h-5 w-5 text-rose-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">종료 임박 혜택</h1>
          <p className="text-sm text-muted-foreground">
            곧 사라지는 혜택을 놓치지 마세요
          </p>
        </div>
      </div>

      <Tabs value={period} onValueChange={setPeriod} className="mt-6">
        <TabsList>
          <TabsTrigger value="7">
            7일 이내 ({expiring7.length})
          </TabsTrigger>
          <TabsTrigger value="30">
            30일 이내 ({expiring30.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="7" className="mt-6">
          <PromotionGrid
            promotions={expiring7}
            variant="compact"
          />
        </TabsContent>

        <TabsContent value="30" className="mt-6">
          <PromotionGrid
            promotions={expiring30}
            variant="compact"
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
