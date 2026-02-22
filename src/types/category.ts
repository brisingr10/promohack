import { CategorySlug } from "./promotion";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  icon: string;
  color: string;
  promotionCount: number;
}
