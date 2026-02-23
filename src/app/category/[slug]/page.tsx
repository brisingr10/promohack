"use client";

import { useState, useEffect, use } from "react";
import { categories } from "@/data/categories";
import { createClient } from "@/lib/supabase/client";
import { dbToPromotion, type DBPromotion } from "@/lib/supabase/mappers";
import { filterPromotions } from "@/lib/helpers";
import { FilterPanel } from "@/components/filter/FilterPanel";
import { FilterChips } from "@/components/filter/FilterChips";
import { PromotionGrid } from "@/components/promotion/PromotionGrid";
import { ActiveFilters, defaultFilters } from "@/types/filter";
import { CategorySlug, Promotion } from "@/types/promotion";
import {
  Sparkles,
  GraduationCap,
  Tv,
  ShoppingBag,
  Landmark,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
import Link from "next/link";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  GraduationCap,
  Tv,
  ShoppingBag,
  Landmark,
};

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const category = categories.find((c) => c.slug === slug);
  const [allPromotions, setAllPromotions] = useState<Promotion[]>([]);
  const [filters, setFilters] = useState<ActiveFilters>({
    ...defaultFilters,
    category: slug as CategorySlug,
  });

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("promotions")
      .select("*")
      .eq("status", "approved")
      .eq("category", slug)
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data) setAllPromotions((data as DBPromotion[]).map(dbToPromotion));
      });
  }, [slug]);

  if (!category) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">카테고리를 찾을 수 없습니다</h1>
      </div>
    );
  }

  const results = filterPromotions(allPromotions, filters);
  const Icon = iconMap[category.icon] || Sparkles;

  const handleRemoveFilter = (key: keyof ActiveFilters) => {
    setFilters((prev) => ({ ...prev, [key]: false }));
  };

  const handleClearAll = () => {
    setFilters({ ...defaultFilters, category: slug as CategorySlug });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">
          홈
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-medium">{category.name}</span>
      </nav>

      {/* Category header */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {category.name} 혜택
          </h1>
          <p className="text-sm text-muted-foreground">
            {category.description}
          </p>
        </div>
      </div>

      {/* Filter chips */}
      <div className="mt-4">
        <FilterChips
          filters={filters}
          onRemove={handleRemoveFilter}
          onClearAll={handleClearAll}
        />
      </div>

      <div className="mt-6 flex gap-8">
        {/* Desktop filter sidebar */}
        <aside className="hidden w-56 shrink-0 lg:block">
          <div className="sticky top-24 rounded-xl border bg-card p-5">
            <FilterPanel filters={filters} onFilterChange={setFilters} />
          </div>
        </aside>

        {/* Results */}
        <div className="min-w-0 flex-1">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{results.length}개</span> 혜택
            </p>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden">
                  <SlidersHorizontal className="mr-2 h-4 w-4" />
                  필터
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[70vh] rounded-t-2xl">
                <SheetHeader>
                  <SheetTitle>필터</SheetTitle>
                </SheetHeader>
                <div className="mt-4 overflow-y-auto px-1">
                  <FilterPanel filters={filters} onFilterChange={setFilters} />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <PromotionGrid promotions={results} />
        </div>
      </div>
    </div>
  );
}
