"use client";

import { ActiveFilters } from "@/types/filter";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { defaultFilters } from "@/types/filter";

interface FilterPanelProps {
  filters: ActiveFilters;
  onFilterChange: (filters: ActiveFilters) => void;
}

interface FilterItem {
  key: keyof ActiveFilters;
  label: string;
}

const koreaFilters: FilterItem[] = [
  { key: "koreaAvailable", label: "한국 가능만" },
  { key: "noCardRequired", label: "카드 불필요" },
  { key: "noVpnRequired", label: "VPN 불필요" },
];

const userFilters: FilterItem[] = [
  { key: "studentEligible", label: "학생 가능" },
  { key: "newUserOnly", label: "신규만" },
];

const riskFilters: FilterItem[] = [
  { key: "lowRisk", label: "리스크 낮음만" },
];

export function FilterPanel({ filters, onFilterChange }: FilterPanelProps) {
  const toggle = (key: keyof ActiveFilters) => {
    onFilterChange({ ...filters, [key]: !filters[key] });
  };

  const hasActiveFilters = Object.entries(filters).some(
    ([key, value]) =>
      key !== "category" && key !== "searchQuery" && value === true
  );

  return (
    <div className="space-y-6">
      {/* Korea filters */}
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          한국 이용 조건
        </h4>
        <div className="space-y-3">
          {koreaFilters.map((item) => (
            <label
              key={item.key}
              className="flex cursor-pointer items-center gap-2.5"
            >
              <Checkbox
                checked={filters[item.key] as boolean}
                onCheckedChange={() => toggle(item.key)}
              />
              <span className="text-sm">{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* User filters */}
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          사용자 조건
        </h4>
        <div className="space-y-3">
          {userFilters.map((item) => (
            <label
              key={item.key}
              className="flex cursor-pointer items-center gap-2.5"
            >
              <Checkbox
                checked={filters[item.key] as boolean}
                onCheckedChange={() => toggle(item.key)}
              />
              <span className="text-sm">{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Risk filters */}
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          리스크
        </h4>
        <div className="space-y-3">
          {riskFilters.map((item) => (
            <label
              key={item.key}
              className="flex cursor-pointer items-center gap-2.5"
            >
              <Checkbox
                checked={filters[item.key] as boolean}
                onCheckedChange={() => toggle(item.key)}
              />
              <span className="text-sm">{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Reset */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-muted-foreground"
          onClick={() =>
            onFilterChange({
              ...defaultFilters,
              category: filters.category,
              searchQuery: filters.searchQuery,
            })
          }
        >
          <RotateCcw className="mr-2 h-3 w-3" />
          전체 초기화
        </Button>
      )}
    </div>
  );
}
