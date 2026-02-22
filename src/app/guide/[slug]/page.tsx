import { guides } from "@/data/guides";
import { notFound } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  ShieldCheck,
  CreditCard,
  UserCheck,
  BookOpen,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  ShieldCheck,
  CreditCard,
  UserCheck,
  BookOpen,
};

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);

  if (!guide) notFound();

  const Icon = iconMap[guide.icon] || BookOpen;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">
          홈
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/guide" className="hover:text-foreground transition-colors">
          가이드
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-medium">{guide.title}</span>
      </nav>

      <article className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
          <Icon className="h-6 w-6 text-blue-600" />
        </div>

        <h1 className="mt-4 text-3xl font-bold text-foreground">
          {guide.title}
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          {guide.subtitle}
        </p>

        <div className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {guide.readTimeMinutes}분 읽기
          </span>
          <span>·</span>
          <span>{guide.lastUpdated} 업데이트</span>
        </div>

        <Separator className="my-8" />

        {/* Steps */}
        <div className="space-y-8">
          {guide.steps.map((step, index) => (
            <section key={index}>
              <h2 className="text-xl font-semibold text-foreground">
                {index + 1}. {step.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.content}
              </p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
