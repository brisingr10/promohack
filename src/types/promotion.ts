export type KoreaStatus = "available" | "conditional" | "unavailable";
export type RiskLevel = "low" | "medium" | "high";
export type BenefitType =
  | "free_trial"
  | "credit"
  | "discount_percent"
  | "discount_amount"
  | "free_tier";
export type TargetAudience = "new_user" | "existing_user" | "student" | "anyone";
export type RequirementType =
  | "card"
  | "phone"
  | "student_id"
  | "vpn"
  | "email"
  | "none";
export type CategorySlug =
  | "ai-saas"
  | "education"
  | "ott"
  | "shopping"
  | "finance";

export interface Benefit {
  type: BenefitType;
  description: string;
  estimatedValueKRW?: number;
  duration?: string;
}

export interface ExecutionStep {
  step: number;
  title: string;
  description: string;
  tip?: string;
}

export interface CancellationGuide {
  location: string;
  recommendedTiming: string;
  notes?: string;
}

export interface Promotion {
  id: string;
  serviceName: string;
  serviceNameKo?: string;
  logoUrl: string;
  category: CategorySlug;
  url: string;
  benefit: Benefit;
  targetAudience: TargetAudience[];
  isStudentOnly: boolean;
  regionRestriction?: string;
  koreaStatus: KoreaStatus;
  koreaStatusNote?: string;
  expiryDate?: string;
  isFirstComeFirstServed: boolean;
  isOngoing: boolean;
  requirements: RequirementType[];
  requirementNotes?: string;
  riskLevel: RiskLevel;
  riskNote?: string;
  executionSteps: ExecutionStep[];
  cancellationGuide?: CancellationGuide;
  lastVerifiedDate: string;
  successCount: number;
  tags: string[];
  createdAt: string;
  featured: boolean;
}
