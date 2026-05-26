import { z } from "zod";

const cleanString = z
  .string()
  .trim()
  .transform((value) => value || "Not specified");

const stringArraySchema = z.array(cleanString).default([]);

export const RiskToleranceSchema = z.enum(["Low", "Medium", "High"]);

export const BidPilotAnalyzeInputSchema = z.object({
  briefText: z
    .string()
    .trim()
    .min(1, "Paste an RFP, tender, grant, procurement notice, or client brief before analyzing.")
    .max(60000, "Brief text is too long. Please keep the opportunity brief under 60,000 characters."),
  companyName: z.string().trim().max(120).optional().or(z.literal("")),
  industry: z.string().trim().max(120).optional().or(z.literal("")),
  budget: z.string().trim().max(120).optional().or(z.literal("")),
  deadline: z.string().trim().max(120).optional().or(z.literal("")),
  teamSize: z.string().trim().max(80).optional().or(z.literal("")),
  capabilities: z.string().trim().max(2000).optional().or(z.literal("")),
  riskTolerance: RiskToleranceSchema.optional()
});

const summarySchema = z.object({
  opportunity_name: cleanString,
  opportunity_type: z
    .enum(["RFP", "Tender", "Grant", "Procurement", "Client Brief", "Freelance Job", "Unknown"])
    .catch("Unknown"),
  buyer_or_client: cleanString,
  short_description: cleanString,
  deadline: cleanString,
  estimated_budget: cleanString,
  industry: cleanString
});

const decisionSchema = z.object({
  bid_fit_score: z.coerce.number().min(0).max(10).catch(0),
  verdict: z
    .enum(["Strong Bid", "Bid With Caution", "Do Not Bid", "Need More Information"])
    .catch("Need More Information"),
  confidence: z.enum(["Low", "Medium", "High"]).catch("Low"),
  plain_english_reason: cleanString
});

export const BidPilotReportSchema = z.object({
  summary: summarySchema,
  decision: decisionSchema,
  key_reasons_to_bid: stringArraySchema,
  key_reasons_not_to_bid: stringArraySchema,
  requirements: z.object({
    deliverables: stringArraySchema,
    eligibility_requirements: stringArraySchema,
    technical_requirements: stringArraySchema,
    commercial_requirements: stringArraySchema,
    legal_or_compliance_requirements: stringArraySchema,
    required_documents: stringArraySchema
  }),
  risks: z
    .array(
      z.object({
        risk: cleanString,
        severity: z.enum(["Low", "Medium", "High"]).catch("Medium"),
        why_it_matters: cleanString,
        mitigation: cleanString
      })
    )
    .default([]),
  missing_information: stringArraySchema,
  clarifying_questions: stringArraySchema,
  proposal_strategy: z.object({
    positioning_angle: cleanString,
    recommended_pricing_strategy: cleanString,
    win_themes: stringArraySchema,
    differentiators_to_emphasize: stringArraySchema,
    things_to_avoid_promising: stringArraySchema
  }),
  proposal_outline: z
    .array(
      z.object({
        section_title: cleanString,
        what_to_include: stringArraySchema
      })
    )
    .default([]),
  executive_summary_draft: cleanString,
  next_7_day_action_plan: z
    .array(
      z.object({
        day: cleanString,
        action: cleanString
      })
    )
    .default([]),
  final_recommendation: cleanString,
  warnings: stringArraySchema.optional(),
  raw_analysis_text: z.string().optional()
});

export type BidPilotAnalyzeInputFromSchema = z.infer<typeof BidPilotAnalyzeInputSchema>;
export type BidPilotReportFromSchema = z.infer<typeof BidPilotReportSchema>;
