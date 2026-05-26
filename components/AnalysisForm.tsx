"use client";

import type { FormEvent, ReactNode } from "react";
import { useMemo, useState } from "react";
import { Building2, CalendarDays, DollarSign, Send, Sparkles, Users } from "lucide-react";
import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { ReportView } from "@/components/ReportView";
import type { BidPilotAnalyzeInput, BidPilotReport, RiskTolerance } from "@/types/bidpilot";

const emptyInput: BidPilotAnalyzeInput = {
  briefText: "",
  companyName: "",
  industry: "",
  budget: "",
  deadline: "",
  teamSize: "",
  capabilities: "",
  riskTolerance: "Medium"
};

interface AnalyzeSuccess {
  success: true;
  report: BidPilotReport;
}

interface AnalyzeFailure {
  success: false;
  error: string;
}

type AnalyzeResponse = AnalyzeSuccess | AnalyzeFailure;

export function AnalysisForm() {
  const [input, setInput] = useState<BidPilotAnalyzeInput>(emptyInput);
  const [report, setReport] = useState<BidPilotReport | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const characterCount = input.briefText.length;
  const canSubmit = useMemo(() => input.briefText.trim().length > 0 && !isLoading, [input.briefText, isLoading]);

  function updateField<K extends keyof BidPilotAnalyzeInput>(field: K, value: BidPilotAnalyzeInput[K]) {
    setInput((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setReport(null);

    if (!input.briefText.trim()) {
      setError("Paste an RFP, tender, grant, procurement notice, or client brief before analyzing.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(input)
      });

      const data = (await response.json()) as AnalyzeResponse;
      if (!response.ok || !data.success) {
        setError(data.success ? "Analysis failed due to a network or API issue." : data.error);
        return;
      }

      setReport(data.report);
      window.setTimeout(() => {
        document.getElementById("report")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    } catch {
      setError("Analysis failed due to a network or API issue.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <form onSubmit={handleSubmit} className="premium-panel rounded-md p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-normal text-mint">Opportunity Intake</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Analyze a live opportunity</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Add the brief plus enough business context for a practical bid strategy.
            </p>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-mint/25 bg-mint/10 text-mint">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>

        <label className="mt-6 block text-sm font-semibold text-slate-200" htmlFor="briefText">
          Opportunity brief
        </label>
        <textarea
          id="briefText"
          value={input.briefText}
          onChange={(event) => updateField("briefText", event.target.value)}
          className="field-surface mt-2 min-h-72 w-full resize-y rounded-md px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-500"
          placeholder="Paste the full RFP, tender, grant brief, procurement notice, client brief, or freelance project request..."
          maxLength={60000}
        />
        <div className="mt-2 flex items-center justify-between gap-4 text-xs text-slate-500">
          <span>Server-side analysis. Your Swarms key is never exposed in the browser.</span>
          <span>{characterCount.toLocaleString()} / 60,000</span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field
            label="Company/team name"
            value={input.companyName || ""}
            onChange={(value) => updateField("companyName", value)}
            placeholder="Acme Studio"
            icon={<Building2 className="h-4 w-4" />}
          />
          <Field
            label="Industry"
            value={input.industry || ""}
            onChange={(value) => updateField("industry", value)}
            placeholder="AI consulting"
            icon={<Sparkles className="h-4 w-4" />}
          />
          <Field
            label="Available budget"
            value={input.budget || ""}
            onChange={(value) => updateField("budget", value)}
            placeholder="$25,000"
            icon={<DollarSign className="h-4 w-4" />}
          />
          <Field
            label="Deadline"
            value={input.deadline || ""}
            onChange={(value) => updateField("deadline", value)}
            placeholder="June 30, 2026"
            icon={<CalendarDays className="h-4 w-4" />}
          />
          <Field
            label="Team size"
            value={input.teamSize || ""}
            onChange={(value) => updateField("teamSize", value)}
            placeholder="4"
            icon={<Users className="h-4 w-4" />}
          />
          <label className="block text-sm font-medium text-slate-200">
            Risk tolerance
            <select
              value={input.riskTolerance || "Medium"}
              onChange={(event) => updateField("riskTolerance", event.target.value as RiskTolerance)}
              className="field-surface mt-2 w-full rounded-md px-3 py-3 text-sm text-white outline-none transition"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>
        </div>

        <label className="mt-4 block text-sm font-semibold text-slate-200" htmlFor="capabilities">
          Capabilities/services offered
        </label>
        <textarea
          id="capabilities"
          value={input.capabilities || ""}
          onChange={(event) => updateField("capabilities", event.target.value)}
          className="field-surface mt-2 min-h-28 w-full resize-y rounded-md px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-500"
          placeholder="Describe relevant services, credentials, delivery strengths, certifications, or constraints."
          maxLength={2000}
        />

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-mint px-5 py-3.5 text-sm font-semibold text-ink shadow-[0_18px_48px_rgba(54,211,153,0.2)] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300 disabled:shadow-none"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {isLoading ? "Analyzing..." : "Analyze Opportunity"}
        </button>
      </form>

      <div className="space-y-5 lg:sticky lg:top-24">
        {isLoading ? <LoadingState /> : null}
        {error ? <ErrorState message={error} /> : null}
        {report ? <ReportView report={report} /> : <EmptyReportState />}
      </div>
    </div>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  icon: ReactNode;
}

function Field({ label, value, onChange, placeholder, icon }: FieldProps) {
  return (
    <label className="block text-sm font-medium text-slate-200">
      <span className="flex items-center gap-2">
        <span className="text-mint">{icon}</span>
        {label}
      </span>
      <input value={value} onChange={(event) => onChange(event.target.value)} className="field-surface mt-2 w-full rounded-md px-3 py-3 text-sm text-white outline-none transition placeholder:text-slate-500" placeholder={placeholder} />
    </label>
  );
}

function EmptyReportState() {
  return (
    <div className="premium-panel rounded-md p-6">
      <p className="text-xs font-semibold uppercase tracking-normal text-mint">Structured Report</p>
      <h2 className="mt-2 text-2xl font-semibold text-white">Your bid decision will appear here.</h2>
      <p className="mt-3 text-sm leading-6 text-slate-400">
        BidPilot will return a bid-fit score, verdict, compliance checklist, missing information, risks,
        clarifying questions, proposal outline, executive summary draft, and a 7-day action plan.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {["Verdict", "Risk map", "Requirements", "Proposal starter"].map((item) => (
          <div key={item} className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-slate-300">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
