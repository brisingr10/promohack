import { guides } from "@/data/guides";
import { GuideCard } from "@/components/guide/GuideCard";
import { BookOpen } from "lucide-react";

export const metadata = {
  title: "활용 가이드",
};

export default function GuidePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
          <BookOpen className="h-5 w-5 text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">활용 가이드</h1>
          <p className="text-sm text-muted-foreground">
            해외 서비스를 안전하고 알뜰하게 이용하는 법
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <GuideCard key={guide.id} guide={guide} />
        ))}
      </div>
    </div>
  );
}
