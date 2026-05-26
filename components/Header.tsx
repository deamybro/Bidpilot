import Link from "next/link";
import { Bot, ExternalLink, ShieldCheck } from "lucide-react";

export function Header() {
  const appName = process.env.NEXT_PUBLIC_APP_NAME || "BidPilot";
  const marketplaceUrl = process.env.NEXT_PUBLIC_SWARMS_MARKETPLACE_URL;

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/72 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
      <Link href="/" className="flex min-w-0 items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-mint/30 bg-mint/10 text-mint shadow-[0_0_36px_rgba(54,211,153,0.16)]">
          <Bot className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block text-lg font-semibold tracking-normal text-white">{appName}</span>
          <span className="block text-xs text-slate-400">Swarms-powered mainnet-ready agent</span>
        </span>
      </Link>

      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-300 sm:inline-flex">
          <ShieldCheck className="h-3.5 w-3.5 text-mint" aria-hidden="true" />
          Server-side Swarms calls
        </span>
        {marketplaceUrl ? (
          <Link
            href={marketplaceUrl}
            className="inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-white/[0.04] px-3 py-2 text-sm font-medium text-slate-100 transition hover:border-mint/40 hover:text-mint"
          >
            Marketplace
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
      </div>
    </header>
  );
}
