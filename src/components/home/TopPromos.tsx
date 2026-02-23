import { getFeaturedPromotions } from "@/lib/data/promotions";
import { PromotionGrid } from "@/components/promotion/PromotionGrid";

export async function TopPromos() {
  const featured = await getFeaturedPromotions(5);

  return (
    <section>
      <div className="mb-6 flex items-center gap-2">
        <h2 className="text-2xl font-bold text-foreground">오늘의 Top 5</h2>
      </div>
      <PromotionGrid promotions={featured} showRank />
    </section>
  );
}
