"use client";

import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Clipboard, Download, Gauge, Target, XCircle } from "lucide-react";
import { ReportSection } from "@/components/ReportSection";
import { createMarkdownReport } from "@/lib/markdown";
import type { BidPilotReport } from "@/types/bidpilot";

interface ReportViewProps {
  report: BidPilotReport;
}

export function ReportView({ report }: ReportViewProps) {
  const markdown = createMarkdownReport(report);

  async function copyReport() {
    await navigator.clipboard.writeText(markdown);
  }

  function downloadMarkdown() {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bidpilot-report-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <article id="report" className="space-y-5">
      <section className="premium-panel rounded-md p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-normal text-mint">BidPilot Report</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{report.summary.opportunity_name}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">{report.decision.plain_english_reason}</p>
          </div>
          <div className="min-w-36 rounded-md border border-mint/25 bg-mint/10 px-5 py-4 text-center shadow-[0_18px_50px_rgba(54,211,153,0.14)]">
            <Gauge className="mx-auto h-5 w-5 text-mint" aria-hidden="true" />
            <div className="mt-2 text-4xl font-semibold text-white">{report.decision.bid_fit_score}</div>
            <div className="text-xs text-slate-400">Bid fit score / 10</div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Badge tone="decision">{report.decision.verdict}</Badge>
          <Badge>Confidence: {report.decision.confidence}</Badge>
          <Badge>{report.summary.opportunity_type}</Badge>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={copyReport}
            className="inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-mint/50 hover:text-mint"
          >
            <Clipboard className="h-4 w-4" aria-hidden="true" />
            Copy Report
          </button>
          <button
            type="button"
            onClick={downloadMarkdown}
            className="inline-flex items-center gap-2 rounded-md bg-mint px-4 py-2.5 text-sm font-semibold text-ink shadow-[0_18px_48px_rgba(54,211,153,0.18)] transition hover:bg-emerald-300"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Markdown Report
          </button>
        </div>
      </section>

      {report.warnings?.length ? (
        <ReportSection title="Warnings">
          <List items={report.warnings} />
        </ReportSection>
      ) : null}

      <ReportSection title="Summary">
        <dl className="grid gap-3 sm:grid-cols-2">
          <SummaryItem label="Buyer/client" value={report.summary.buyer_or_client} />
          <SummaryItem label="Deadline" value={report.summary.deadline} />
          <SummaryItem label="Estimated budget" value={report.summary.estimated_budget} />
          <SummaryItem label="Industry" value={report.summary.industry} />
        </dl>
        <p className="mt-4">{report.summary.short_description}</p>
      </ReportSection>

      <div className="grid gap-5 lg:grid-cols-2">
        <ReportSection title="Reasons To Bid">
          <IconList items={report.key_reasons_to_bid} icon="yes" />
        </ReportSection>
        <ReportSection title="Reasons Not To Bid">
          <IconList items={report.key_reasons_not_to_bid} icon="no" />
        </ReportSection>
      </div>

      <ReportSection title="Requirements">
        <div className="grid gap-4 sm:grid-cols-2">
          <RequirementBlock title="Deliverables" items={report.requirements.deliverables} />
          <RequirementBlock title="Eligibility" items={report.requirements.eligibility_requirements} />
          <RequirementBlock title="Technical" items={report.requirements.technical_requirements} />
          <RequirementBlock title="Commercial" items={report.requirements.commercial_requirements} />
          <RequirementBlock title="Legal/compliance" items={report.requirements.legal_or_compliance_requirements} />
          <RequirementBlock title="Required documents" items={report.requirements.required_documents} />
        </div>
      </ReportSection>

      <ReportSection title="Risks And Mitigations">
        <div className="grid gap-3">
          {report.risks.length ? (
            report.risks.map((risk) => (
              <div key={`${risk.risk}-${risk.severity}`} className="rounded-md border border-white/10 bg-ink/45 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="flex items-center gap-2 font-semibold text-white">
                    <AlertTriangle className="h-4 w-4 text-coral" aria-hidden="true" />
                    {risk.risk}
                  </h4>
                  <Badge tone={risk.severity === "High" ? "danger" : risk.severity === "Medium" ? "warning" : "calm"}>
                    {risk.severity}
                  </Badge>
                </div>
                <p className="mt-2 text-slate-300">{risk.why_it_matters}</p>
                <p className="mt-2 text-slate-400">Mitigation: {risk.mitigation}</p>
              </div>
            ))
          ) : (
            <p>No specific risks identified.</p>
          )}
        </div>
      </ReportSection>

      <div className="grid gap-5 lg:grid-cols-2">
        <ReportSection title="Missing Information">
          <List items={report.missing_information} />
        </ReportSection>
        <ReportSection title="Clarifying Questions">
          <List items={report.clarifying_questions} />
        </ReportSection>
      </div>

      <ReportSection title="Proposal Strategy">
        <div className="grid gap-3 sm:grid-cols-2">
          <StrategyCallout title="Positioning" text={report.proposal_strategy.positioning_angle} />
          <StrategyCallout title="Pricing" text={report.proposal_strategy.recommended_pricing_strategy} />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <RequirementBlock title="Win themes" items={report.proposal_strategy.win_themes} />
          <RequirementBlock title="Differentiators" items={report.proposal_strategy.differentiators_to_emphasize} />
          <RequirementBlock title="Avoid promising" items={report.proposal_strategy.things_to_avoid_promising} />
        </div>
      </ReportSection>

      <ReportSection title="Proposal Outline">
        <div className="space-y-4">
          {report.proposal_outline.length ? (
            report.proposal_outline.map((section) => (
              <div key={section.section_title}>
                <h4 className="font-semibold text-white">{section.section_title}</h4>
                <List items={section.what_to_include} />
              </div>
            ))
          ) : (
            <p>No proposal outline generated.</p>
          )}
        </div>
      </ReportSection>

      <ReportSection title="Executive Summary Draft">
        <p className="whitespace-pre-wrap">{report.executive_summary_draft}</p>
      </ReportSection>

      <ReportSection title="Next 7-Day Action Plan">
        <ol className="space-y-3">
          {report.next_7_day_action_plan.length ? (
            report.next_7_day_action_plan.map((item) => (
              <li key={`${item.day}-${item.action}`} className="rounded-md border border-white/10 bg-ink/40 p-3">
                <span className="font-semibold text-white">{item.day}: </span>
                {item.action}
              </li>
            ))
          ) : (
            <li>Not specified</li>
          )}
        </ol>
      </ReportSection>

      <ReportSection title="Final Recommendation">
        <p className="text-base leading-7 text-white">{report.final_recommendation}</p>
      </ReportSection>
    </article>
  );
}

function Badge({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "decision" | "danger" | "warning" | "calm" }) {
  const toneClass = {
    default: "border-white/10 bg-white/[0.08] text-slate-200",
    decision: "border-mint/25 bg-mint/10 text-mint",
    danger: "border-coral/30 bg-coral/10 text-orange-100",
    warning: "border-amber-300/25 bg-amber-300/10 text-amber-100",
    calm: "border-mint/25 bg-mint/10 text-mint"
  }[tone];

  return <span className={`rounded-md border px-3 py-1 text-xs font-medium ${toneClass}`}>{children}</span>;
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-ink/40 p-3">
      <dt className="text-xs uppercase tracking-normal text-slate-500">{label}</dt>
      <dd className="mt-1 text-sm text-slate-200">{value}</dd>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  if (!items.length) {
    return <p>Not specified</p>;
  }

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function IconList({ items, icon }: { items: string[]; icon: "yes" | "no" }) {
  if (!items.length) {
    return <p>Not specified</p>;
  }

  const Icon = icon === "yes" ? CheckCircle2 : XCircle;
  const color = icon === "yes" ? "text-mint" : "text-coral";

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${color}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function RequirementBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-semibold text-white">{title}</h4>
      <div className="mt-2">
        <List items={items} />
      </div>
    </div>
  );
}

function StrategyCallout({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-ink/45 p-4">
      <h4 className="flex items-center gap-2 font-semibold text-white">
        <Target className="h-4 w-4 text-mint" aria-hidden="true" />
        {title}
      </h4>
      <p className="mt-2 text-slate-300">{text}</p>
    </div>
  );
}
