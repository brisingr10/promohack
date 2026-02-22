import { Badge } from "@/components/ui/badge";
import { getDday, formatDday } from "@/lib/helpers";

interface ExpiryCountdownProps {
  expiryDate?: string;
  isOngoing: boolean;
}

export function ExpiryCountdown({ expiryDate, isOngoing }: ExpiryCountdownProps) {
  if (isOngoing) {
    return (
      <Badge variant="outline" className="bg-slate-50 text-slate-600 border-slate-200 text-[10px] px-1.5 py-0 hover:bg-slate-50">
        상시
      </Badge>
    );
  }

  if (!expiryDate) {
    return (
      <Badge variant="outline" className="bg-slate-50 text-slate-500 border-slate-200 text-[10px] px-1.5 py-0 hover:bg-slate-50">
        종료일 미정
      </Badge>
    );
  }

  const days = getDday(expiryDate);

  if (days < 0) {
    return (
      <Badge variant="outline" className="bg-slate-100 text-slate-400 border-slate-200 text-[10px] px-1.5 py-0 hover:bg-slate-100">
        종료됨
      </Badge>
    );
  }

  if (days <= 7) {
    return (
      <Badge className="bg-rose-600 text-white text-[10px] px-1.5 py-0 hover:bg-rose-600">
        {formatDday(days)}
      </Badge>
    );
  }

  if (days <= 30) {
    return (
      <Badge className="bg-amber-500 text-white text-[10px] px-1.5 py-0 hover:bg-amber-500">
        {formatDday(days)}
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className="bg-slate-50 text-slate-600 border-slate-200 text-[10px] px-1.5 py-0 hover:bg-slate-50">
      {formatDday(days)}
    </Badge>
  );
}
