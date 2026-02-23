import { Benefit } from "@/types/promotion";
import { formatKRW, getBenefitTypeLabel } from "@/lib/helpers";
import { Badge } from "@/components/ui/badge";

interface BenefitDisplayProps {
  benefit: Benefit;
  size?: "sm" | "lg";
}

export function BenefitDisplay({ benefit, size = "sm" }: BenefitDisplayProps) {
  if (size === "lg") {
    return (
      <div>
        <Badge variant="outline" className="mb-2 text-xs bg-[oklch(0.96_0.02_255)] text-[oklch(0.38_0.12_255)] border-[oklch(0.91_0.04_255)] hover:bg-[oklch(0.96_0.02_255)]">
          {getBenefitTypeLabel(benefit.type)}
        </Badge>
        <p className="text-xl font-bold text-foreground">{benefit.description}</p>
        <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
          {benefit.estimatedValueKRW && (
            <span>약 {formatKRW(benefit.estimatedValueKRW)} 상당</span>
          )}
          {benefit.duration && (
            <>
              <span>·</span>
              <span>{benefit.duration}</span>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm font-semibold text-foreground line-clamp-2">
        {benefit.description}
      </p>
      {benefit.estimatedValueKRW && (
        <p className="mt-0.5 text-xs text-muted-foreground">
          약 {formatKRW(benefit.estimatedValueKRW)} 상당
          {benefit.duration ? ` · ${benefit.duration}` : ""}
        </p>
      )}
    </div>
  );
}
