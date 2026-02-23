import { getRecentPromotions } from "@/lib/data/promotions";
import { PromotionGrid } from "@/components/promotion/PromotionGrid";

export async function NewlyAdded() {
  const newest = await getRecentPromotions(6);

  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold text-foreground">신규 등록</h2>
      <PromotionGrid promotions={newest} />
    </section>
  );
}
