"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FilterPanel } from "@/components/filter/FilterPanel";
import { FilterChips } from "@/components/filter/FilterChips";
import { CategoryTabs } from "@/components/filter/CategoryTabs";
import { PromotionGrid } from "@/components/promotion/PromotionGrid";
import { createClient } from "@/lib/supabase/client";
import { dbToPromotion, type DBPromotion } from "@/lib/supabase/mappers";
import { filterPromotions } from "@/lib/helpers";
import { ActiveFilters, defaultFilters } from "@/types/filter";
import { CategorySlug, Promotion } from "@/types/promotion";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

export default function SearchPage() {
  const [allPromotions, setAllPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<ActiveFilters>(defaultFilters);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("promotions")
      .select("*")
      .eq("status", "approved")
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data) setAllPromotions((data as DBPromotion[]).map(dbToPromotion));
        setLoading(false);
      });
  }, []);

  const activeFilters: ActiveFilters = {
    ...filters,
    searchQuery: query || undefined,
  };

  const results = filterPromotions(allPromotions, activeFilters);

  const handleCategoryChange = (category?: CategorySlug) => {
    setFilters((prev) => ({ ...prev, category }));
  };

  const handleRemoveFilter = (key: keyof ActiveFilters) => {
    setFilters((prev) => ({ ...prev, [key]: false }));
  };

  const handleClearAll = () => {
    setFilters({ ...defaultFilters, category: filters.category });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <h1 className="text-2xl font-bold text-foreground">필터 검색</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        조건을 선택해 딱 맞는 혜택을 찾아보세요
      </p>

      {/* Search bar */}
      <div className="relative mt-6">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="서비스명, 혜택, 태그 검색..."
          className="h-11 pl-10 rounded-xl"
        />
      </div>

      {/* Category tabs */}
      <div className="mt-4">
        <CategoryTabs
          activeCategory={filters.category}
          onCategoryChange={handleCategoryChange}
        />
      </div>

      {/* Filter chips */}
      <div className="mt-3">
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
              <span className="font-semibold text-foreground">{results.length}개</span> 혜택이 검색되었습니다
            </p>

            {/* Mobile filter button */}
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
