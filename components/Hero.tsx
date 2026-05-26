import type { ReactNode } from "react";
import { ArrowDownRight, CheckCircle2, FileText, ShieldCheck, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-[1fr_0.76fr] lg:px-8 lg:pb-16 lg:pt-16">
      <div className="max-w-3xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-mint/25 bg-mint/10 px-3 py-2 text-sm font-medium text-mint">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          Built for real Swarms API execution
        </div>
        <h1 className="text-4xl font-semibold leading-tight tracking-normal text-white sm:text-5xl lg:text-6xl">
          Turn RFPs and client briefs into bid decisions in minutes.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          Paste a tender, grant brief, procurement notice, or client request. BidPilot returns a go/no-go verdict, risk checklist,
          proposal outline, and executive summary draft.
        </p>
        <a
          href="#analyze"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-mint px-5 py-3 text-sm font-semibold text-ink shadow-[0_18px_48px_rgba(54,211,153,0.22)] transition hover:bg-emerald-300"
        >
          Analyze an Opportunity
          <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
          <HeroSignal icon={<FileText className="h-4 w-4" />} title="Paste text" text="No storage required" />
          <HeroSignal icon={<Sparkles className="h-4 w-4" />} title="Swarms agent" text="Real API route" />
          <HeroSignal icon={<CheckCircle2 className="h-4 w-4" />} title="Markdown" text="Export-ready report" />
        </div>
      </div>

      <div className="premium-panel self-end rounded-md p-6">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-normal text-mint">Report Pack</p>
            <p className="mt-1 text-lg font-semibold text-white">Bid readiness in one pass</p>
          </div>
          <span className="rounded-md border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-slate-300">V1</span>
        </div>
        <ul className="mt-5 space-y-4 text-sm leading-6 text-slate-300">
          <HeroListItem title="Decision" text="Go/no-go verdict, bid-fit score, and confidence." />
          <HeroListItem title="Compliance" text="Checklist, required documents, and missing information." />
          <HeroListItem title="Strategy" text="Win themes, risks, questions, proposal outline, and next actions." />
        </ul>
      </div>
    </section>
  );
}

function HeroSignal({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.045] p-3">
      <div className="flex items-center gap-2 text-mint">
        {icon}
        <span className="text-sm font-semibold text-white">{title}</span>
      </div>
      <p className="mt-1 text-xs text-slate-400">{text}</p>
    </div>
  );
}

function HeroListItem({ title, text }: { title: string; text: string }) {
  return (
    <li className="grid grid-cols-[6rem_1fr] gap-3">
      <span className="font-semibold text-white">{title}</span>
      <span>{text}</span>
    </li>
  );
}
