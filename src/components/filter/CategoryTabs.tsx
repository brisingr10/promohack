"use client";

import { CategorySlug } from "@/types/promotion";
import { categories } from "@/data/categories";
import {
  Sparkles,
  GraduationCap,
  Tv,
  ShoppingBag,
  Landmark,
  LayoutGrid,
} from "lucide-react";

interface CategoryTabsProps {
  activeCategory?: CategorySlug;
  onCategoryChange: (category?: CategorySlug) => void;
}

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  GraduationCap,
  Tv,
  ShoppingBag,
  Landmark,
};

export function CategoryTabs({
  activeCategory,
  onCategoryChange,
}: CategoryTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {/* All */}
      <button
        onClick={() => onCategoryChange(undefined)}
        className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
          !activeCategory
            ? "bg-primary text-white"
            : "bg-muted text-muted-foreground hover:bg-muted/80"
        }`}
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        전체
      </button>

      {categories.map((cat) => {
        const Icon = iconMap[cat.icon] || Sparkles;
        const isActive = activeCategory === cat.slug;
        return (
          <button
            key={cat.slug}
            onClick={() => onCategoryChange(cat.slug)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "bg-primary text-white"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {cat.name}
          </button>
        );
      })}
    </div>
  );
}
