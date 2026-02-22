import { promotions } from "@/data/promotions";
import { PromotionGrid } from "@/components/promotion/PromotionGrid";

export function NewlyAdded() {
  const newest = [...promotions]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6);

  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold text-foreground">신규 등록</h2>
      <PromotionGrid promotions={newest} />
    </section>
  );
}
