import Anthropic from "@anthropic-ai/sdk";

export interface DealDetectionResult {
  isDeal: boolean;
  confidence: number;
  dealType:
    | "free_trial"
    | "credit"
    | "discount"
    | "free_tier"
    | "none";
  serviceName: string | null;
  briefDescription: string | null;
  reasoning: string;
}

const SYSTEM_PROMPT = `You are a deal detection system for PromoHack, a Korean platform that helps users find digital service promotions (free trials, credits, discounts).

Your job: Determine if a post contains a DIGITAL SERVICE promotional deal.

Rules:
- Only DIGITAL/ONLINE services count (SaaS, AI tools, education platforms, OTT, fintech)
- Physical product deals are NOT relevant
- Referral-only benefits → low confidence
- Expired deals → isDeal: false
- General product launches without a deal → isDeal: false
- If unsure, set isDeal: true with low confidence so a human can review

Respond with JSON only, no markdown fences.`;

const USER_PROMPT = `Analyze this post:

Title: {title}
Content: {content}
Source: {source} ({sourceUrl})

JSON response format:
{
  "isDeal": boolean,
  "confidence": number (0.0-1.0),
  "dealType": "free_trial" | "credit" | "discount" | "free_tier" | "none",
  "serviceName": string | null,
  "briefDescription": string | null,
  "reasoning": string
}`;

export async function detectDeal(post: {
  title: string;
  content: string;
  source: string;
  sourceUrl: string;
}): Promise<DealDetectionResult> {
  const client = new Anthropic();

  const prompt = USER_PROMPT.replace("{title}", post.title)
    .replace("{content}", post.content.substring(0, 2000))
    .replace("{source}", post.source)
    .replace("{sourceUrl}", post.sourceUrl);

  const response = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 400,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: prompt }],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";

  try {
    return JSON.parse(text) as DealDetectionResult;
  } catch {
    return {
      isDeal: false,
      confidence: 0,
      dealType: "none",
      serviceName: null,
      briefDescription: null,
      reasoning: `Failed to parse AI response: ${text.substring(0, 200)}`,
    };
  }
}
