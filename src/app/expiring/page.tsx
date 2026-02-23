"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { dbToPromotion, type DBPromotion } from "@/lib/supabase/mappers";
import { getExpiringPromotions } from "@/lib/helpers";
import { PromotionGrid } from "@/components/promotion/PromotionGrid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock } from "lucide-react";
import type { Promotion } from "@/types/promotion";

export default function ExpiringPage() {
  const [allPromotions, setAllPromotions] = useState<Promotion[]>([]);
  const [period, setPeriod] = useState("30");

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("promotions")
      .select("*")
      .eq("status", "approved")
      .not("expiry_date", "is", null)
      .order("expiry_date", { ascending: true })
      .then(({ data }) => {
        if (data) setAllPromotions((data as DBPromotion[]).map(dbToPromotion));
      });
  }, []);

  const expiring7 = getExpiringPromotions(allPromotions, 7);
  const expiring30 = getExpiringPromotions(allPromotions, 30);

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
