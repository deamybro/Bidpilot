import type { BidPilotReport } from "@/types/bidpilot";

function list(items: string[]): string {
  return items.length ? items.map((item) => `- ${item}`).join("\n") : "- Not specified";
}

function heading(title: string): string {
  return `\n## ${title}\n`;
}

export function createMarkdownReport(report: BidPilotReport): string {
  const lines: string[] = [
    "# BidPilot Analysis Report",
    "",
    `Generated: ${new Date().toISOString()}`,
    "",
    `Verdict: ${report.decision.verdict}`,
    `Bid fit score: ${report.decision.bid_fit_score}/10`,
    `Confidence: ${report.decision.confidence}`,
    "",
    report.decision.plain_english_reason
  ];

  if (report.warnings?.length) {
    lines.push(heading("Warnings"), list(report.warnings));
  }

  lines.push(
    heading("Opportunity Summary"),
    `- Opportunity name: ${report.summary.opportunity_name}`,
    `- Type: ${report.summary.opportunity_type}`,
    `- Buyer/client: ${report.summary.buyer_or_client}`,
    `- Deadline: ${report.summary.deadline}`,
    `- Estimated budget: ${report.summary.estimated_budget}`,
    `- Industry: ${report.summary.industry}`,
    `- Description: ${report.summary.short_description}`,
    heading("Reasons To Bid"),
    list(report.key_reasons_to_bid),
    heading("Reasons Not To Bid"),
    list(report.key_reasons_not_to_bid),
    heading("Requirements"),
    "### Deliverables",
    list(report.requirements.deliverables),
    "### Eligibility Requirements",
    list(report.requirements.eligibility_requirements),
    "### Technical Requirements",
    list(report.requirements.technical_requirements),
    "### Commercial Requirements",
    list(report.requirements.commercial_requirements),
    "### Legal Or Compliance Requirements",
    list(report.requirements.legal_or_compliance_requirements),
    "### Required Documents",
    list(report.requirements.required_documents),
    heading("Risks And Mitigations"),
    report.risks.length
      ? report.risks
          .map(
            (risk) =>
              `### ${risk.risk}\n- Severity: ${risk.severity}\n- Why it matters: ${risk.why_it_matters}\n- Mitigation: ${risk.mitigation}`
          )
          .join("\n\n")
      : "No specific risks identified.",
    heading("Missing Information"),
    list(report.missing_information),
    heading("Clarifying Questions"),
    list(report.clarifying_questions),
    heading("Proposal Strategy"),
    `- Positioning angle: ${report.proposal_strategy.positioning_angle}`,
    `- Pricing strategy: ${report.proposal_strategy.recommended_pricing_strategy}`,
    "### Win Themes",
    list(report.proposal_strategy.win_themes),
    "### Differentiators To Emphasize",
    list(report.proposal_strategy.differentiators_to_emphasize),
    "### Things To Avoid Promising",
    list(report.proposal_strategy.things_to_avoid_promising),
    heading("Proposal Outline"),
    report.proposal_outline.length
      ? report.proposal_outline
          .map((section) => `### ${section.section_title}\n${list(section.what_to_include)}`)
          .join("\n\n")
      : "No proposal outline generated.",
    heading("Executive Summary Draft"),
    report.executive_summary_draft,
    heading("Next 7-Day Action Plan"),
    report.next_7_day_action_plan.length
      ? report.next_7_day_action_plan.map((item) => `- ${item.day}: ${item.action}`).join("\n")
      : "- Not specified",
    heading("Final Recommendation"),
    report.final_recommendation
  );

  if (report.raw_analysis_text) {
    lines.push(heading("Raw Analysis Text"), report.raw_analysis_text);
  }

  return lines.join("\n");
}
