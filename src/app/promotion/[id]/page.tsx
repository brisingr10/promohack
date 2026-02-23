import { notFound } from "next/navigation";
import { getPromotionBySlug, getRelatedPromotions } from "@/lib/data/promotions";
import { KoreaStatusBadge } from "@/components/promotion/KoreaStatusBadge";
import { RiskBadge } from "@/components/promotion/RiskBadge";
import { BenefitDisplay } from "@/components/promotion/BenefitDisplay";
import { StepGuide } from "@/components/promotion/StepGuide";
import { RequirementTags } from "@/components/promotion/RequirementTags";
import { ExpiryCountdown } from "@/components/promotion/ExpiryCountdown";
import { PromotionGrid } from "@/components/promotion/PromotionGrid";
import { formatDateKo } from "@/lib/helpers";
import type { CategorySlug } from "@/types/promotion";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ChevronRight,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Shield,
  Clock,
  Sparkles,
  GraduationCap,
  Tv,
  ShoppingBag,
  Landmark,
  Users,
} from "lucide-react";

const categoryIcons: Record<string, React.ElementType> = {
  "ai-saas": Sparkles,
  education: GraduationCap,
  ott: Tv,
  shopping: ShoppingBag,
  finance: Landmark,
};

const categoryLabels: Record<string, string> = {
  "ai-saas": "AI·SaaS",
  education: "교육",
  ott: "구독(OTT)",
  shopping: "쇼핑",
  finance: "금융 혜택",
};

const audienceLabels: Record<string, string> = {
  new_user: "신규 사용자",
  existing_user: "기존 사용자",
  student: "학생",
  anyone: "누구나",
};

export default async function PromotionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const promotion = await getPromotionBySlug(id);

  if (!promotion) notFound();

  const CategoryIcon = categoryIcons[promotion.category] || Sparkles;
  const related = await getRelatedPromotions(
    promotion.category as CategorySlug,
    promotion.id,
    3
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">
          홈
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link
          href={`/category/${promotion.category}`}
          className="hover:text-foreground transition-colors"
        >
          {categoryLabels[promotion.category]}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-medium">
          {promotion.serviceName}
        </span>
      </nav>

      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[oklch(0.97_0.008_75)] border border-[oklch(0.93_0.006_75)]">
            <CategoryIcon className="h-7 w-7 text-[oklch(0.48_0.02_55)]" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold text-foreground">
                {promotion.serviceName}
              </h1>
              <KoreaStatusBadge status={promotion.koreaStatus} />
              <RiskBadge level={promotion.riskLevel} />
            </div>
            {promotion.koreaStatusNote && (
              <p className="mt-1 text-sm text-muted-foreground">
                {promotion.koreaStatusNote}
              </p>
            )}
          </div>
        </div>

        <Separator className="my-6" />

        {/* Benefit */}
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            혜택 정보
          </h2>
          <div className="rounded-xl border bg-card p-5">
            <BenefitDisplay benefit={promotion.benefit} size="lg" />
          </div>
        </section>

        <Separator className="my-6" />

        {/* Conditions */}
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <Users className="h-3.5 w-3.5" />
            </span>
            적용 조건
          </h2>
          <div className="rounded-xl border bg-card p-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">대상</span>
              <span className="font-medium">
                {promotion.targetAudience
                  .map((a) => audienceLabels[a])
                  .join(", ")}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">필요 조건</span>
              <RequirementTags requirements={promotion.requirements} />
            </div>
            {promotion.requirementNotes && (
              <p className="text-xs text-muted-foreground">
                * {promotion.requirementNotes}
              </p>
            )}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">종료일</span>
              <ExpiryCountdown
                expiryDate={promotion.expiryDate}
                isOngoing={promotion.isOngoing}
              />
            </div>
            {promotion.isFirstComeFirstServed && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">선착순 여부</span>
                <span className="font-medium text-rose-600">선착순</span>
              </div>
            )}
          </div>
        </section>

        <Separator className="my-6" />

        {/* Execution guide */}
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[oklch(0.94_0.03_155)] text-[oklch(0.45_0.12_155)]">
              <CheckCircle2 className="h-3.5 w-3.5" />
            </span>
            실행 가이드
          </h2>
          <div className="rounded-xl border bg-card p-5">
            <StepGuide steps={promotion.executionSteps} />
          </div>
        </section>

        {/* Cancellation guide */}
        {promotion.cancellationGuide && (
          <>
            <Separator className="my-6" />
            <section>
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[oklch(0.94_0.03_70)] text-[oklch(0.50_0.12_70)]">
                  <Shield className="h-3.5 w-3.5" />
                </span>
                자동결제 방지
              </h2>
              <div className="rounded-xl border bg-card p-5 space-y-3">
                <div className="flex items-start justify-between gap-4 text-sm">
                  <span className="text-muted-foreground shrink-0">해지 위치</span>
                  <span className="font-medium text-right font-mono text-xs">
                    {promotion.cancellationGuide.location}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">권장 타이밍</span>
                  <span className="font-medium">
                    {promotion.cancellationGuide.recommendedTiming}
                  </span>
                </div>
                {promotion.cancellationGuide.notes && (
                  <p className="text-xs text-muted-foreground bg-[oklch(0.97_0.01_70)] rounded-lg p-3">
                    {promotion.cancellationGuide.notes}
                  </p>
                )}
              </div>
            </section>
          </>
        )}

        {/* Risk note */}
        {promotion.riskNote && (
          <>
            <Separator className="my-6" />
            <section>
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[oklch(0.94_0.03_25)] text-[oklch(0.50_0.15_25)]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                </span>
                리스크 안내
              </h2>
              <div className="rounded-xl border border-[oklch(0.90_0.04_25)] bg-[oklch(0.97_0.01_25)] p-5">
                <p className="text-sm text-[oklch(0.42_0.12_25)]">{promotion.riskNote}</p>
              </div>
            </section>
          </>
        )}

        <Separator className="my-6" />

        {/* Verification */}
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[oklch(0.94_0.03_155)] text-[oklch(0.45_0.12_155)]">
              <Clock className="h-3.5 w-3.5" />
            </span>
            검증 정보
          </h2>
          <div className="rounded-xl border bg-card p-5">
            <div className="flex items-center gap-6 text-sm">
              <div>
                <span className="text-muted-foreground">최근 검증일</span>
                <p className="mt-0.5 font-semibold">
                  {formatDateKo(promotion.lastVerifiedDate)}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">성공 후기</span>
                <p className="mt-0.5 font-semibold">
                  {promotion.successCount}건
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="mt-8">
          <a href={promotion.url} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="w-full rounded-xl text-base">
              혜택 바로가기
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 text-xl font-bold text-foreground">
              비슷한 혜택
            </h2>
            <PromotionGrid promotions={related} />
          </section>
        )}
      </div>
    </div>
  );
}
