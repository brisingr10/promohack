import { Promotion } from "@/types/promotion";
import { PromotionCard } from "./PromotionCard";
import { SearchX } from "lucide-react";

interface PromotionGridProps {
  promotions: Promotion[];
  variant?: "default" | "compact";
  showRank?: boolean;
}

export function PromotionGrid({
  promotions,
  variant = "default",
  showRank = false,
}: PromotionGridProps) {
  if (promotions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <SearchX className="h-12 w-12 text-muted-foreground/40" />
        <h3 className="mt-4 text-lg font-semibold text-foreground">
          조건에 맞는 혜택이 없습니다
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          필터를 조정해 보세요.
        </p>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className="space-y-3">
        {promotions.map((promo) => (
          <PromotionCard
            key={promo.id}
            promotion={promo}
            variant="compact"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {promotions.map((promo, index) => (
        <PromotionCard
          key={promo.id}
          promotion={promo}
          variant={showRank ? "featured" : "default"}
          rank={showRank ? index + 1 : undefined}
        />
      ))}
    </div>
  );
}
