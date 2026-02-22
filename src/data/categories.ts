import { Category } from "@/types/category";

export const categories: Category[] = [
  {
    slug: "ai-saas",
    name: "AI·SaaS",
    description: "AI 도구와 SaaS 서비스 혜택",
    icon: "Sparkles",
    color: "violet",
    promotionCount: 7,
  },
  {
    slug: "education",
    name: "교육",
    description: "온라인 강의 및 교육 플랫폼 혜택",
    icon: "GraduationCap",
    color: "blue",
    promotionCount: 2,
  },
  {
    slug: "ott",
    name: "구독(OTT)",
    description: "영상·음악 스트리밍 구독 혜택",
    icon: "Tv",
    color: "rose",
    promotionCount: 3,
  },
  {
    slug: "shopping",
    name: "쇼핑",
    description: "해외 쇼핑 할인 및 배송 혜택",
    icon: "ShoppingBag",
    color: "amber",
    promotionCount: 1,
  },
  {
    slug: "finance",
    name: "금융 혜택",
    description: "해외송금, 환전, 카드 혜택",
    icon: "Landmark",
    color: "emerald",
    promotionCount: 1,
  },
];
