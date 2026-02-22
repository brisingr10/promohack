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
    dotClass: "bg-emerald-500",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-50",
  },
  medium: {
    label: "리스크 보통",
    dotClass: "bg-amber-500",
    className: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-50",
  },
  high: {
    label: "리스크 높음",
    dotClass: "bg-rose-500",
    className: "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-50",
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
