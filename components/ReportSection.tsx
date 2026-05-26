import type { ReactNode } from "react";

interface ReportSectionProps {
  title: string;
  children: ReactNode;
}

export function ReportSection({ title, children }: ReportSectionProps) {
  return (
    <section className="rounded-md border border-white/10 bg-white/[0.045] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.16)]">
      <h3 className="border-b border-white/10 pb-3 text-base font-semibold text-white">{title}</h3>
      <div className="mt-4 text-sm leading-6 text-slate-300">{children}</div>
    </section>
  );
}
