import { Promotion } from "@/types/promotion";
import { ActiveFilters } from "@/types/filter";
import { RequirementType } from "@/types/promotion";

export function getDday(expiryDate: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDate);
  expiry.setHours(0, 0, 0, 0);
  return Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function formatDday(days: number): string {
  if (days < 0) return "종료됨";
  if (days === 0) return "D-Day";
  return `D-${days}`;
}

export function formatKRW(amount: number): string {
  if (amount >= 100000) {
    const man = Math.floor(amount / 10000);
    return `₩${man}만`;
  }
  return `₩${amount.toLocaleString("ko-KR")}`;
}

export function formatDateKo(isoDate: string): string {
  const date = new Date(isoDate);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}.${m}.${d}`;
}

export function filterPromotions(
  promos: Promotion[],
  filters: ActiveFilters
): Promotion[] {
  return promos.filter((p) => {
    if (filters.koreaAvailable && p.koreaStatus !== "available") return false;
    if (filters.noCardRequired && p.requirements.includes("card")) return false;
    if (filters.noVpnRequired && p.requirements.includes("vpn")) return false;
    if (filters.studentEligible && !p.targetAudience.includes("student")) return false;
    if (filters.newUserOnly && !p.targetAudience.includes("new_user")) return false;
    if (filters.lowRisk && p.riskLevel !== "low") return false;
    if (filters.category && p.category !== filters.category) return false;
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const searchable = [
        p.serviceName,
        p.serviceNameKo,
        p.benefit.description,
        ...p.tags,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(q)) return false;
    }
    return true;
  });
}

export function getExpiringPromotions(
  promos: Promotion[],
  withinDays: number
): Promotion[] {
  return promos
    .filter((p) => {
      if (!p.expiryDate) return false;
      const days = getDday(p.expiryDate);
      return days >= 0 && days <= withinDays;
    })
    .sort((a, b) => getDday(a.expiryDate!) - getDday(b.expiryDate!));
}

export function getFeaturedPromotions(promos: Promotion[]): Promotion[] {
  return promos.filter((p) => p.featured);
}

export function getRequirementLabel(req: RequirementType): string {
  const labels: Record<RequirementType, string> = {
    card: "카드 필요",
    phone: "전화번호",
    student_id: "학생 인증",
    vpn: "VPN 필요",
    email: "이메일",
    none: "조건 없음",
  };
  return labels[req];
}

export function getBenefitTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    free_trial: "무료 체험",
    credit: "크레딧",
    discount_percent: "할인",
    discount_amount: "할인",
    free_tier: "무료",
  };
  return labels[type] || type;
}
