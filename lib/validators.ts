import type { BidPilotAnalyzeInput } from "@/types/bidpilot";

export function hasEnoughSignal(input: BidPilotAnalyzeInput): boolean {
  const briefLength = input.briefText.trim().length;
  const optionalContext = [
    input.companyName,
    input.industry,
    input.budget,
    input.deadline,
    input.teamSize,
    input.capabilities,
    input.riskTolerance
  ]
    .filter(Boolean)
    .join(" ")
    .trim();

  return briefLength >= 40 || (briefLength >= 15 && optionalContext.length >= 20);
}

export function toOptionalValue(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}
