import Link from "next/link";
import { categories } from "@/data/categories";
import { Card, CardContent } from "@/components/ui/card";
import {
  Sparkles,
  GraduationCap,
  Tv,
  ShoppingBag,
  Landmark,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  GraduationCap,
  Tv,
  ShoppingBag,
  Landmark,
};

const colorMap: Record<string, string> = {
  violet: "from-violet-500/10 to-violet-500/5 text-violet-600",
  blue: "from-blue-500/10 to-blue-500/5 text-blue-600",
  rose: "from-rose-500/10 to-rose-500/5 text-rose-600",
  amber: "from-amber-500/10 to-amber-500/5 text-amber-600",
  emerald: "from-emerald-500/10 to-emerald-500/5 text-emerald-600",
};

export function CategoryShowcase() {
  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold text-foreground">카테고리</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((cat) => {
          const Icon = iconMap[cat.icon] || Sparkles;
          const colors = colorMap[cat.color] || colorMap.blue;
          return (
            <Link key={cat.slug} href={`/category/${cat.slug}`}>
              <Card className="transition-all hover:shadow-md hover:-translate-y-0.5 py-0">
                <CardContent className="flex flex-col items-center p-5 text-center">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${colors}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-foreground">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {cat.promotionCount}개 혜택
                  </p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
