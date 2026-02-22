export interface GuideStep {
  title: string;
  content: string;
}

export interface Guide {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "payment" | "verification" | "cancellation" | "general";
  icon: string;
  readTimeMinutes: number;
  lastUpdated: string;
  steps: GuideStep[];
}
