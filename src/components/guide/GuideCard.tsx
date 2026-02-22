import Link from "next/link";
import { Guide } from "@/types/guide";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, ShieldCheck, CreditCard, UserCheck, BookOpen } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  ShieldCheck,
  CreditCard,
  UserCheck,
  BookOpen,
};

export function GuideCard({ guide }: { guide: Guide }) {
  const Icon = iconMap[guide.icon] || BookOpen;

  return (
    <Link href={`/guide/${guide.slug}`}>
      <Card className="h-full transition-all hover:shadow-md hover:-translate-y-0.5 py-0">
        <CardContent className="p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
            <Icon className="h-5 w-5 text-blue-600" />
          </div>
          <h3 className="mt-3 text-base font-semibold text-foreground">
            {guide.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {guide.subtitle}
          </p>
          <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{guide.readTimeMinutes}분 읽기</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
