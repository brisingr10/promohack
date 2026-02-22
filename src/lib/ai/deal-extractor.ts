import Anthropic from "@anthropic-ai/sdk";

export interface DealExtraction {
  serviceName: string;
  serviceNameKo: string | null;
  category: "ai-saas" | "education" | "ott" | "shopping" | "finance";
  url: string;
  benefit: {
    type:
      | "free_trial"
      | "credit"
      | "discount_percent"
      | "discount_amount"
      | "free_tier";
    description: string;
    estimatedValueKRW: number | null;
    duration: string | null;
  };
  targetAudience: string[];
  isStudentOnly: boolean;
  koreaStatus: "available" | "conditional" | "unavailable";
  koreaStatusNote: string | null;
  expiryDate: string | null;
  isFirstComeFirstServed: boolean;
  isOngoing: boolean;
  requirements: string[];
  requirementNotes: string | null;
  riskLevel: "low" | "medium" | "high";
  riskNote: string | null;
  executionSteps: {
    step: number;
    title: string;
    description: string;
    tip?: string;
  }[];
  cancellationGuide: {
    location: string;
    recommendedTiming: string;
    notes?: string;
  } | null;
  tags: string[];
  confidence: number;
}

const SYSTEM_PROMPT = `You are an expert deal analyst for PromoHack, a Korean platform that helps Korean users find and use international digital service promotions.

Your job: Convert a raw deal post into a complete Korean-language promotion entry.

CRITICAL RULES:
1. Korea availability:
   - "available": Korean credit/debit cards accepted, no VPN needed, no IP blocks
   - "conditional": Requires VPN, international card, or workaround
   - "unavailable": Service blocked in Korea or Korean payment impossible
2. KRW conversion: 1 USD ≈ 1,350 KRW
3. Execution steps: Must be actionable for Korean users, with Korean UI navigation
4. Tags: Mix of Korean and English for searchability
5. Risk assessment:
   - "low": Official promotion, straightforward process
   - "medium": Requires workarounds, terms may change
   - "high": Against ToS, account risk, VPN-dependent
6. ALL user-facing text MUST be in Korean (descriptions, steps, notes)
7. If the deal URL is unclear, use the service's main URL
8. Include cancellation guide whenever the deal involves subscription/recurring payment

Respond with JSON only, no markdown fences.`;

const USER_PROMPT = `Analyze this deal and produce a Korean-language promotion entry:

Source Post:
Title: {title}
Content: {content}
URL: {sourceUrl}

JSON response format:
{
  "serviceName": "English service name",
  "serviceNameKo": "Korean name or null",
  "category": "ai-saas" | "education" | "ott" | "shopping" | "finance",
  "url": "Direct URL to the deal",
  "benefit": {
    "type": "free_trial" | "credit" | "discount_percent" | "discount_amount" | "free_tier",
    "description": "Korean description",
    "estimatedValueKRW": number or null,
    "duration": "Korean duration string"
  },
  "targetAudience": ["new_user" | "existing_user" | "student" | "anyone"],
  "isStudentOnly": boolean,
  "koreaStatus": "available" | "conditional" | "unavailable",
  "koreaStatusNote": "Korean note",
  "expiryDate": "YYYY-MM-DD" or null,
  "isFirstComeFirstServed": boolean,
  "isOngoing": boolean,
  "requirements": ["card" | "phone" | "student_id" | "vpn" | "email" | "none"],
  "requirementNotes": "Korean notes" or null,
  "riskLevel": "low" | "medium" | "high",
  "riskNote": "Korean risk note" or null,
  "executionSteps": [
    { "step": 1, "title": "Korean title", "description": "Korean description", "tip": "optional" }
  ],
  "cancellationGuide": { "location": "...", "recommendedTiming": "...", "notes": "..." } or null,
  "tags": ["Korean and English tags"],
  "confidence": number (0.0-1.0)
}`;

export async function extractDeal(post: {
  title: string;
  content: string;
  sourceUrl: string;
}): Promise<DealExtraction> {
  const client = new Anthropic();

  const prompt = USER_PROMPT.replace("{title}", post.title)
    .replace("{content}", post.content.substring(0, 4000))
    .replace("{sourceUrl}", post.sourceUrl);

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2500,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: prompt }],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";

  try {
    return JSON.parse(text) as DealExtraction;
  } catch {
    throw new Error(
      `Failed to parse extraction response: ${text.substring(0, 300)}`
    );
  }
}
