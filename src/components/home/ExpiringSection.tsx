import Link from "next/link";
import { promotions } from "@/data/promotions";
import { getExpiringPromotions } from "@/lib/helpers";
import { PromotionCard } from "@/components/promotion/PromotionCard";
import { ArrowRight } from "lucide-react";

export function ExpiringSection() {
  const expiring = getExpiringPromotions(promotions, 60);

  if (expiring.length === 0) return null;

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">종료 임박</h2>
        <Link
          href="/expiring"
          className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          전체 보기 <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {expiring.map((promo) => (
          <div key={promo.id} className="w-[300px] shrink-0">
            <PromotionCard promotion={promo} />
          </div>
        ))}
      </div>
    </section>
  );
}
