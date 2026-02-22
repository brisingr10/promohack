import { CategorySlug } from "./promotion";

export interface ActiveFilters {
  koreaAvailable: boolean;
  noCardRequired: boolean;
  noVpnRequired: boolean;
  studentEligible: boolean;
  newUserOnly: boolean;
  lowRisk: boolean;
  category?: CategorySlug;
  searchQuery?: string;
}

export const defaultFilters: ActiveFilters = {
  koreaAvailable: false,
  noCardRequired: false,
  noVpnRequired: false,
  studentEligible: false,
  newUserOnly: false,
  lowRisk: false,
};
