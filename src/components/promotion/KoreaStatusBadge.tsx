import { Badge } from "@/components/ui/badge";
import { KoreaStatus } from "@/types/promotion";

interface KoreaStatusBadgeProps {
  status: KoreaStatus;
  note?: string;
  size?: "sm" | "md";
}

const statusConfig: Record<
  KoreaStatus,
  { label: string; className: string }
> = {
  available: {
    label: "한국 가능",
    className: "bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-100",
  },
  conditional: {
    label: "조건부",
    className: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-50",
  },
  unavailable: {
    label: "불가",
    className: "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-50",
  },
};

export function KoreaStatusBadge({ status, size = "md" }: KoreaStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge
      variant="outline"
      className={`${config.className} ${
        size === "sm" ? "text-[10px] px-1.5 py-0" : "text-xs px-2 py-0.5"
      } font-medium`}
    >
      {config.label}
    </Badge>
  );
}
