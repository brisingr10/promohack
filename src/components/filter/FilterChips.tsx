"use client";

import { ActiveFilters } from "@/types/filter";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

interface FilterChipsProps {
  filters: ActiveFilters;
  onRemove: (key: keyof ActiveFilters) => void;
  onClearAll: () => void;
}

const filterLabels: Record<string, string> = {
  koreaAvailable: "한국 가능",
  noCardRequired: "카드 불필요",
  noVpnRequired: "VPN 불필요",
  studentEligible: "학생 가능",
  newUserOnly: "신규만",
  lowRisk: "리스크 낮음",
};

export function FilterChips({ filters, onRemove, onClearAll }: FilterChipsProps) {
  const activeKeys = Object.entries(filters)
    .filter(
      ([key, value]) =>
        key !== "category" && key !== "searchQuery" && value === true
    )
    .map(([key]) => key);

  if (activeKeys.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {activeKeys.map((key) => (
        <Badge
          key={key}
          variant="secondary"
          className="cursor-pointer gap-1 pl-2.5 pr-1.5 py-1 text-xs"
          onClick={() => onRemove(key as keyof ActiveFilters)}
        >
          {filterLabels[key]}
          <X className="h-3 w-3" />
        </Badge>
      ))}
      <button
        onClick={onClearAll}
        className="text-xs text-muted-foreground hover:text-foreground transition-colors"
      >
        모두 지우기
      </button>
    </div>
  );
}
