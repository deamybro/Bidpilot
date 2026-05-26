import { BIDPILOT_SYSTEM_PROMPT } from "@/lib/bidpilotPrompt";
import { BidPilotReportSchema } from "@/lib/reportSchema";
import type { BidPilotAnalyzeInput, BidPilotReport } from "@/types/bidpilot";

const SWARMS_AGENT_COMPLETIONS_URL = "https://api.swarms.world/v1/agent/completions";

class SwarmsClientError extends Error {
  constructor(
    message: string,
    public readonly status?: number
  ) {
    super(message);
    this.name = "SwarmsClientError";
  }
}

function compact(value: string | undefined): string {
  return value?.trim() || "Not specified";
}

function buildTask(input: BidPilotAnalyzeInput): string {
  return `Analyze this opportunity and return only valid JSON matching the BidPilot schema.

User context:
- Company/team name: ${compact(input.companyName)}
- Industry: ${compact(input.industry)}
- Available budget: ${compact(input.budget)}
- Deadline: ${compact(input.deadline)}
- Team size: ${compact(input.teamSize)}
- Capabilities/services offered: ${compact(input.capabilities)}
- Risk tolerance: ${compact(input.riskTolerance)}

Opportunity brief:
${input.briefText.trim()}`;
}

function extractOutputText(responseBody: unknown): string {
  if (typeof responseBody === "string") {
    return responseBody;
  }

  if (!responseBody || typeof responseBody !== "object") {
    return "";
  }

  const body = responseBody as Record<string, unknown>;
  const outputs = body.outputs ?? body.output ?? body.response ?? body.result;

  if (typeof outputs === "string") {
    return outputs;
  }

  if (Array.isArray(outputs)) {
    return outputs
      .map((item) => {
        if (typeof item === "string") {
          return item;
        }
        if (item && typeof item === "object") {
          const output = item as Record<string, unknown>;
          return (
            output.content ??
            output.text ??
            output.response ??
            output.output ??
            JSON.stringify(output)
          );
        }
        return "";
      })
      .filter(Boolean)
      .join("\n");
  }

  if (outputs && typeof outputs === "object") {
    const output = outputs as Record<string, unknown>;
    const value = output.content ?? output.text ?? output.response ?? output.output;
    return typeof value === "string" ? value : JSON.stringify(outputs);
  }

  return JSON.stringify(responseBody);
}

function extractJsonCandidate(text: string): string {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) {
    return fenced[1].trim();
  }

  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return text.slice(firstBrace, lastBrace + 1).trim();
  }

  return text.trim();
}

function fallbackReport(rawText: string, warning: string): BidPilotReport {
  return {
    summary: {
      opportunity_name: "Not specified",
      opportunity_type: "Unknown",
      buyer_or_client: "Not specified",
      short_description: rawText ? "Raw Swarms analysis returned below." : "No usable analysis text returned.",
      deadline: "Not specified",
      estimated_budget: "Not specified",
      industry: "Not specified"
    },
    decision: {
      bid_fit_score: 0,
      verdict: "Need More Information",
      confidence: "Low",
      plain_english_reason: warning
    },
    key_reasons_to_bid: [],
    key_reasons_not_to_bid: [],
    requirements: {
      deliverables: [],
      eligibility_requirements: [],
      technical_requirements: [],
      commercial_requirements: [],
      legal_or_compliance_requirements: [],
      required_documents: []
    },
    risks: [
      {
        risk: "Malformed AI output",
        severity: "Medium",
        why_it_matters: "BidPilot could not validate the model output against the required report schema.",
        mitigation: "Review the raw analysis text and retry the analysis. If this repeats, tighten the marketplace prompt JSON instructions."
      }
    ],
    missing_information: [],
    clarifying_questions: [],
    proposal_strategy: {
      positioning_angle: "Not specified",
      recommended_pricing_strategy: "Not specified",
      win_themes: [],
      differentiators_to_emphasize: [],
      things_to_avoid_promising: []
    },
    proposal_outline: [],
    executive_summary_draft: rawText || "Not specified",
    next_7_day_action_plan: [],
    final_recommendation: warning,
    warnings: [warning],
    raw_analysis_text: rawText || undefined
  };
}

function parseReport(text: string): BidPilotReport {
  try {
    const parsed = JSON.parse(extractJsonCandidate(text)) as unknown;
    const result = BidPilotReportSchema.safeParse(parsed);
    if (result.success) {
      return result.data;
    }

    return fallbackReport(text, "Swarms returned JSON, but it did not match the BidPilot report schema.");
  } catch {
    return fallbackReport(text, "Swarms returned malformed output. A raw fallback report is shown.");
  }
}

export async function analyzeWithSwarms(input: BidPilotAnalyzeInput): Promise<BidPilotReport> {
  const apiKey = process.env.SWARMS_API_KEY?.trim();
  if (!apiKey) {
    throw new SwarmsClientError("Swarms API key is missing. Add SWARMS_API_KEY to your environment variables.");
  }

  const marketplacePromptId = process.env.SWARMS_MARKETPLACE_PROMPT_ID?.trim();
  const agentConfig: Record<string, unknown> = {
    model_name: process.env.SWARMS_MODEL_NAME?.trim() || "gpt-4o-mini",
    max_loops: 1,
    temperature: 0.2,
    max_tokens: 6000
  };

  if (marketplacePromptId) {
    agentConfig.marketplace_prompt_id = marketplacePromptId;
  } else {
    agentConfig.agent_name = process.env.SWARMS_AGENT_NAME?.trim() || "BidPilot";
    agentConfig.system_prompt = BIDPILOT_SYSTEM_PROMPT;
  }

  let response: Response;
  try {
    response = await fetch(SWARMS_AGENT_COMPLETIONS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey
      },
      body: JSON.stringify({
        agent_config: agentConfig,
        task: buildTask(input)
      })
    });
  } catch {
    throw new SwarmsClientError("Analysis failed due to a network or API issue.");
  }

  if (response.status === 401 || response.status === 403) {
    throw new SwarmsClientError("Swarms API authentication failed. Check your API key.", response.status);
  }

  if (response.status === 429) {
    throw new SwarmsClientError("Swarms API rate limit reached. Try again later.", response.status);
  }

  if (!response.ok) {
    throw new SwarmsClientError("Analysis failed due to a network or API issue.", response.status);
  }

  const responseBody = (await response.json().catch(() => null)) as unknown;
  const outputText = extractOutputText(responseBody);
  return parseReport(outputText);
}

export { SwarmsClientError };
