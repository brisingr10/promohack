import { Badge } from "@/components/ui/badge";
import { getDday, formatDday } from "@/lib/helpers";

interface ExpiryCountdownProps {
  expiryDate?: string;
  isOngoing: boolean;
}

export function ExpiryCountdown({ expiryDate, isOngoing }: ExpiryCountdownProps) {
  if (isOngoing) {
    return (
      <Badge variant="outline" className="bg-[oklch(0.97_0.005_75)] text-[oklch(0.48_0.015_55)] border-[oklch(0.93_0.006_75)] text-[10px] px-1.5 py-0 hover:bg-[oklch(0.97_0.005_75)]">
        상시
      </Badge>
    );
  }

  if (!expiryDate) {
    return (
      <Badge variant="outline" className="bg-[oklch(0.97_0.005_75)] text-[oklch(0.52_0.012_55)] border-[oklch(0.93_0.006_75)] text-[10px] px-1.5 py-0 hover:bg-[oklch(0.97_0.005_75)]">
        종료일 미정
      </Badge>
    );
  }

  const days = getDday(expiryDate);

  if (days < 0) {
    return (
      <Badge variant="outline" className="bg-[oklch(0.96_0.004_75)] text-[oklch(0.60_0.010_55)] border-[oklch(0.93_0.006_75)] text-[10px] px-1.5 py-0 hover:bg-[oklch(0.96_0.004_75)]">
        종료됨
      </Badge>
    );
  }

  /* Urgent: 7 days or less — warm rose, high contrast */
  if (days <= 7) {
    return (
      <Badge className="bg-[oklch(0.55_0.22_25)] text-white text-[10px] px-1.5 py-0 hover:bg-[oklch(0.55_0.22_25)]">
        {formatDday(days)}
      </Badge>
    );
  }

  /* Soon: 30 days or less — warm amber */
  if (days <= 30) {
    return (
      <Badge className="bg-[oklch(0.72_0.16_70)] text-white text-[10px] px-1.5 py-0 hover:bg-[oklch(0.72_0.16_70)]">
        {formatDday(days)}
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className="bg-[oklch(0.97_0.005_75)] text-[oklch(0.48_0.015_55)] border-[oklch(0.93_0.006_75)] text-[10px] px-1.5 py-0 hover:bg-[oklch(0.97_0.005_75)]">
      {formatDday(days)}
    </Badge>
  );
}
