import Link from "next/link";
import { Promotion } from "@/types/promotion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { KoreaStatusBadge } from "./KoreaStatusBadge";
import { RiskBadge } from "./RiskBadge";
import { ExpiryCountdown } from "./ExpiryCountdown";
import { BenefitDisplay } from "./BenefitDisplay";
import { formatDateKo } from "@/lib/helpers";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  Tv,
  ShoppingBag,
  Landmark,
} from "lucide-react";

interface PromotionCardProps {
  promotion: Promotion;
  variant?: "default" | "compact" | "featured";
  rank?: number;
}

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
  finance: "금융",
};

export function PromotionCard({
  promotion,
  variant = "default",
  rank,
}: PromotionCardProps) {
  const CategoryIcon = categoryIcons[promotion.category] || Sparkles;

  if (variant === "compact") {
    return (
      <Link href={`/promotion/${promotion.id}`}>
        <Card className="transition-all hover:shadow-[0_2px_8px_oklch(0.20_0.01_55/0.06)] hover:-translate-y-0.5 py-0 bg-card">
          <CardContent className="flex items-center gap-4 p-4">
            {/* Category icon — warm surface */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[oklch(0.97_0.008_75)] border border-[oklch(0.93_0.006_75)]">
              <CategoryIcon className="h-5 w-5 text-[oklch(0.48_0.02_55)]" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold truncate text-foreground">
                  {promotion.serviceName}
                </span>
                <KoreaStatusBadge status={promotion.koreaStatus} size="sm" />
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground truncate">
                {promotion.benefit.description}
              </p>
            </div>

            <ExpiryCountdown
              expiryDate={promotion.expiryDate}
              isOngoing={promotion.isOngoing}
            />
          </CardContent>
        </Card>
      </Link>
    );
  }

  return (
    <Link href={`/promotion/${promotion.id}`}>
      <Card
        className={`group relative transition-all hover:shadow-[0_2px_12px_oklch(0.20_0.01_55/0.07)] hover:-translate-y-0.5 py-0 bg-card ${
          variant === "featured"
            ? "border-primary/20 shadow-[0_1px_4px_oklch(0.20_0.01_55/0.04)]"
            : ""
        }`}
      >
        {/* Featured rank badge — trust-blue instead of violet gradient */}
        {rank && (
          <div className="absolute -left-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground shadow-[0_1px_4px_oklch(0.20_0.01_55/0.15)] z-10">
            {rank}
          </div>
        )}

        <CardContent className="p-5">
          {/* Header: Logo + Name + Status */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              {/* Category icon — warm tint, no cold gradient */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[oklch(0.97_0.008_75)] border border-[oklch(0.93_0.006_75)]">
                <CategoryIcon className="h-5 w-5 text-[oklch(0.48_0.02_55)]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {promotion.serviceName}
                </h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-xs text-muted-foreground">
                    {categoryLabels[promotion.category]}
                  </span>
                  <ExpiryCountdown
                    expiryDate={promotion.expiryDate}
                    isOngoing={promotion.isOngoing}
                  />
                </div>
              </div>
            </div>
            <KoreaStatusBadge status={promotion.koreaStatus} />
          </div>

          {/* Benefit */}
          <div className="mt-4">
            <BenefitDisplay benefit={promotion.benefit} />
          </div>

          {/* Tags — warm neutral tints instead of cold slate/blue */}
          <div className="mt-3 flex flex-wrap gap-1">
            {promotion.isStudentOnly && (
              <Badge variant="outline" className="bg-[oklch(0.96_0.02_285)] text-[oklch(0.42_0.12_285)] border-[oklch(0.91_0.04_285)] text-[10px] px-1.5 py-0 hover:bg-[oklch(0.96_0.02_285)]">
                학생 전용
              </Badge>
            )}
            {promotion.targetAudience.includes("new_user") && !promotion.isStudentOnly && (
              <Badge variant="outline" className="bg-[oklch(0.96_0.02_255)] text-[oklch(0.42_0.10_255)] border-[oklch(0.91_0.04_255)] text-[10px] px-1.5 py-0 hover:bg-[oklch(0.96_0.02_255)]">
                신규만
              </Badge>
            )}
            {!promotion.requirements.includes("card") && (
              <Badge variant="outline" className="bg-[oklch(0.97_0.005_75)] text-[oklch(0.48_0.015_55)] border-[oklch(0.93_0.006_75)] text-[10px] px-1.5 py-0 hover:bg-[oklch(0.97_0.005_75)]">
                카드 불필요
              </Badge>
            )}
            {!promotion.requirements.includes("vpn") && (
              <Badge variant="outline" className="bg-[oklch(0.97_0.005_75)] text-[oklch(0.48_0.015_55)] border-[oklch(0.93_0.006_75)] text-[10px] px-1.5 py-0 hover:bg-[oklch(0.97_0.005_75)]">
                VPN 불필요
              </Badge>
            )}
            <RiskBadge level={promotion.riskLevel} />
          </div>

          {/* Footer: Verification + CTA */}
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <CheckCircle2 className="h-3 w-3 text-[oklch(0.58_0.14_155)]" />
              <span>{formatDateKo(promotion.lastVerifiedDate)} 검증</span>
              <span>·</span>
              <span>성공 {promotion.successCount}건</span>
            </div>
            <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
              자세히 <ArrowRight className="h-3 w-3" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
