import { NextResponse } from "next/server";
import { BidPilotAnalyzeInputSchema, BidPilotReportSchema } from "@/lib/reportSchema";
import { analyzeWithSwarms, SwarmsClientError } from "@/lib/swarmsClient";
import { hasEnoughSignal, toOptionalValue } from "@/lib/validators";
import type { BidPilotAnalyzeInput } from "@/types/bidpilot";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function errorResponse(error: string, status = 400) {
  return NextResponse.json({ success: false, error }, { status });
}

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return errorResponse("Invalid JSON request body.", 400);
  }

  const parsed = BidPilotAnalyzeInputSchema.safeParse(json);
  if (!parsed.success) {
    return errorResponse(parsed.error.issues[0]?.message || "Invalid analysis request.", 400);
  }

  const input: BidPilotAnalyzeInput = {
    briefText: parsed.data.briefText.trim(),
    companyName: toOptionalValue(parsed.data.companyName),
    industry: toOptionalValue(parsed.data.industry),
    budget: toOptionalValue(parsed.data.budget),
    deadline: toOptionalValue(parsed.data.deadline),
    teamSize: toOptionalValue(parsed.data.teamSize),
    capabilities: toOptionalValue(parsed.data.capabilities),
    riskTolerance: parsed.data.riskTolerance
  };

  if (!hasEnoughSignal(input)) {
    return errorResponse(
      "Please add more opportunity details, or include enough company context for a preliminary analysis.",
      400
    );
  }

  try {
    const report = await analyzeWithSwarms(input);
    const normalized = BidPilotReportSchema.parse(report);
    return NextResponse.json({ success: true, report: normalized });
  } catch (error) {
    if (error instanceof SwarmsClientError) {
      const status = error.status === 401 || error.status === 403 ? 401 : error.status === 429 ? 429 : 500;
      return errorResponse(error.message, status);
    }

    return errorResponse("Analysis failed due to a network or API issue.", 500);
  }
}
