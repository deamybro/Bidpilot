import { Loader2 } from "lucide-react";

export function LoadingState() {
  return (
    <div className="rounded-md border border-mint/25 bg-mint/10 p-4 text-sm text-mint">
      <div className="flex items-center gap-3">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        <span>Analyzing with Swarms. This can take a moment for longer briefs.</span>
      </div>
    </div>
  );
}
