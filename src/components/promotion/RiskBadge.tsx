import { Badge } from "@/components/ui/badge";
import { RiskLevel } from "@/types/promotion";

interface RiskBadgeProps {
  level: RiskLevel;
  note?: string;
}

const riskConfig: Record<
  RiskLevel,
  { label: string; dotClass: string; className: string }
> = {
  low: {
    label: "리스크 낮음",
    dotClass: "bg-[oklch(0.58_0.14_155)]",
    className: "bg-[oklch(0.97_0.01_155)] text-[oklch(0.38_0.10_155)] border-[oklch(0.92_0.03_155)] hover:bg-[oklch(0.97_0.01_155)]",
  },
  medium: {
    label: "리스크 보통",
    dotClass: "bg-[oklch(0.72_0.16_70)]",
    className: "bg-[oklch(0.97_0.01_70)] text-[oklch(0.42_0.10_55)] border-[oklch(0.92_0.03_70)] hover:bg-[oklch(0.97_0.01_70)]",
  },
  high: {
    label: "리스크 높음",
    dotClass: "bg-[oklch(0.55_0.22_25)]",
    className: "bg-[oklch(0.97_0.01_25)] text-[oklch(0.42_0.10_25)] border-[oklch(0.92_0.03_25)] hover:bg-[oklch(0.97_0.01_25)]",
  },
};

export function RiskBadge({ level }: RiskBadgeProps) {
  const config = riskConfig[level];

  return (
    <Badge variant="outline" className={`${config.className} text-[10px] px-1.5 py-0 font-medium`}>
      <span className={`mr-1 inline-block h-1.5 w-1.5 rounded-full ${config.dotClass}`} />
      {config.label}
    </Badge>
  );
}
