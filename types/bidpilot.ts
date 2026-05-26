export type OpportunityType =
  | "RFP"
  | "Tender"
  | "Grant"
  | "Procurement"
  | "Client Brief"
  | "Freelance Job"
  | "Unknown";

export type BidVerdict =
  | "Strong Bid"
  | "Bid With Caution"
  | "Do Not Bid"
  | "Need More Information";

export type Confidence = "Low" | "Medium" | "High";
export type RiskTolerance = "Low" | "Medium" | "High";
export type RiskSeverity = "Low" | "Medium" | "High";

export interface BidPilotAnalyzeInput {
  briefText: string;
  companyName?: string;
  industry?: string;
  budget?: string;
  deadline?: string;
  teamSize?: string;
  capabilities?: string;
  riskTolerance?: RiskTolerance;
}

export interface BidPilotReport {
  summary: {
    opportunity_name: string;
    opportunity_type: OpportunityType;
    buyer_or_client: string;
    short_description: string;
    deadline: string;
    estimated_budget: string;
    industry: string;
  };
  decision: {
    bid_fit_score: number;
    verdict: BidVerdict;
    confidence: Confidence;
    plain_english_reason: string;
  };
  key_reasons_to_bid: string[];
  key_reasons_not_to_bid: string[];
  requirements: {
    deliverables: string[];
    eligibility_requirements: string[];
    technical_requirements: string[];
    commercial_requirements: string[];
    legal_or_compliance_requirements: string[];
    required_documents: string[];
  };
  risks: Array<{
    risk: string;
    severity: RiskSeverity;
    why_it_matters: string;
    mitigation: string;
  }>;
  missing_information: string[];
  clarifying_questions: string[];
  proposal_strategy: {
    positioning_angle: string;
    recommended_pricing_strategy: string;
    win_themes: string[];
    differentiators_to_emphasize: string[];
    things_to_avoid_promising: string[];
  };
  proposal_outline: Array<{
    section_title: string;
    what_to_include: string[];
  }>;
  executive_summary_draft: string;
  next_7_day_action_plan: Array<{
    day: string;
    action: string;
  }>;
  final_recommendation: string;
  warnings?: string[];
  raw_analysis_text?: string;
}
