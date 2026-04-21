export type CareLevel =
  | "support1"
  | "support2"
  | "care1"
  | "care2"
  | "care3"
  | "care4"
  | "care5";

export type MobilityLevel = "can_commute" | "conditional" | "difficult";
export type CurrentLocation = "home" | "hospital" | "considering_facility";
export type PersonWish =
  | "stay_home"
  | "try_daycare"
  | "try_home_care"
  | "consider_facility"
  | "avoid_facility";
export type FamilyWish = "outsource_all" | "balanced" | "family_heavy";
export type PlanFeasibility = "feasible" | "adjustable" | "infeasible";
export type PlanType = "home" | "residential";
export type FamilyBurden = "low" | "medium" | "high";

export interface SimulationInput {
  budget: {
    self: number;
    family: number;
  };
  personState: {
    careLevel: CareLevel;
    hasDementia: boolean;
    currentLocation: CurrentLocation;
    mobilityLevel: MobilityLevel;
  };
  personWishes: PersonWish[];
  familyWish: FamilyWish;
  concerns: string;
}

export interface ServiceItem {
  name: string;
  frequency: string;
  monthlyCostEstimate: number;
}

export interface MonthlyCost {
  serviceTotal: number;
  housingCost: number;
  foodCost: number;
  otherCost: number;
  totalMin: number;
  totalMax: number;
}

export interface Plan {
  id: string;
  name: string;
  type: PlanType;
  feasibility: PlanFeasibility;
  monthlyCost: MonthlyCost;
  services: ServiceItem[];
  targetPerson: string;
  suitableReasons: string[];
  priorities: string[];
  compromises: string[];
  classificationReason: string;
  adjustmentSuggestion?: string;
  notes: string[];
  familyBurden: FamilyBurden;
  score: number;
}

export interface Insight {
  id: string;
  type:
    | "budget_increase"
    | "family_involvement"
    | "mobility"
    | "facility_option"
    | "cost_comparison"
    | "service_reduction";
  title: string;
  description: string;
  impact: string;
}

export interface SimulationResult {
  summary: {
    feasibleCount: number;
    adjustableCount: number;
    infeasibleCount: number;
    totalBudget: number;
  };
  feasiblePlans: Plan[];
  adjustablePlans: Plan[];
  infeasiblePlans: Plan[];
  insights: Insight[];
}
