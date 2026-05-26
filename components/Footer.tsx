import Link from "next/link";

export function Footer() {
  const appName = process.env.NEXT_PUBLIC_APP_NAME || "BidPilot";
  const ticker = process.env.NEXT_PUBLIC_TOKEN_TICKER || "BIDBOT";
  const tokenAddress = process.env.NEXT_PUBLIC_TOKEN_ADDRESS;
  const marketplaceUrl = process.env.NEXT_PUBLIC_SWARMS_MARKETPLACE_URL;

  return (
    <footer className="border-t border-white/10 bg-ink/55 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-white">{appName}</p>
          <p className="mt-1">Token ticker: {ticker}</p>
          {tokenAddress ? <p className="mt-1 break-all">Token address: {tokenAddress}</p> : null}
        </div>
        <div className="space-y-2 md:text-right">
          {marketplaceUrl ? (
            <Link href={marketplaceUrl} className="block text-mint hover:text-emerald-300">
              Swarms Marketplace
            </Link>
          ) : null}
          <p>Not financial advice. BidPilot helps with proposal strategy and does not guarantee contract wins.</p>
        </div>
      </div>
    </footer>
  );
}
