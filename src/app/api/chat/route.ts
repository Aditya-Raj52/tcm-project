import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { evaluateSafety } from "@/lib/tcm/safety";
import { buildSystemPrompt } from "@/lib/tcm/system-prompt";
import { runOfflineDemo } from "@/lib/tcm/offline-demo";
import type {
  AiMode,
  SafetyAlert,
  TcmApiRequest,
  TcmApiResponse,
  TcmSummaryCard,
} from "@/lib/tcm/types";

function parseJsonPayload(rawText: string): Partial<TcmApiResponse> | null {
  const trimmed = rawText.trim();
  const unfenced = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(unfenced) as Partial<TcmApiResponse>;
  } catch {
    const start = unfenced.indexOf("{");
    const end = unfenced.lastIndexOf("}");
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(unfenced.slice(start, end + 1)) as Partial<TcmApiResponse>;
      } catch {
        return null;
      }
    }
    return null;
  }
}

function normalizeSummaryCard(card: unknown): TcmSummaryCard | null {
  if (!card || typeof card !== "object") return null;
  const c = card as Record<string, unknown>;
  const asArray = (v: unknown) =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

  if (typeof c.likelyPattern !== "string" || !c.likelyPattern.trim()) return null;

  return {
    likelyPattern: c.likelyPattern,
    confidenceNote:
      typeof c.confidenceNote === "string"
        ? c.confidenceNote
        : "Gentle pattern impression — not a medical diagnosis.",
    alternativePatterns: asArray(c.alternativePatterns),
    symptomsNoted: asArray(c.symptomsNoted),
    foodsToFavor: asArray(c.foodsToFavor),
    teasAndWarmers: asArray(c.teasAndWarmers),
    dailyHabits: asArray(c.dailyHabits),
    thingsToEaseBackOn: asArray(c.thingsToEaseBackOn),
    bookConcepts: asArray(c.bookConcepts),
    whenToSeeDoctor: asArray(c.whenToSeeDoctor),
    gentleNote:
      typeof c.gentleNote === "string"
        ? c.gentleNote
        : "Notice how your body responds to one small shift at a time.",
  };
}

function buildResponsePayload(
  rawText: string,
  deterministicSafety: SafetyAlert | null,
  mode: AiMode
): TcmApiResponse {
  const parsed = parseJsonPayload(rawText);

  const modelSafety = parsed?.safetyAlert ?? null;
  const mergedSafety =
    modelSafety?.severity === "urgent"
      ? modelSafety
      : deterministicSafety ?? modelSafety;

  const validStages = new Set([
    "gathering",
    "pattern_check",
    "summary",
    "safety_alert",
  ]);

  const stage =
    mergedSafety?.severity === "urgent"
      ? "safety_alert"
      : parsed?.stage && validStages.has(parsed.stage)
        ? parsed.stage
        : "gathering";

  return {
    reply:
      typeof parsed?.reply === "string" && parsed.reply.trim()
        ? parsed.reply.trim()
        : rawText.trim() ||
          "I'm here with you. Could you tell me a little more about what you're noticing?",
    stage,
    gatheredSymptoms: Array.isArray(parsed?.gatheredSymptoms)
      ? parsed.gatheredSymptoms.filter((s): s is string => typeof s === "string")
      : [],
    safetyAlert: mergedSafety,
    summaryCard:
      stage === "safety_alert" ? null : normalizeSummaryCard(parsed?.summaryCard),
    mode,
  };
}

async function callGroq(
  apiKey: string,
  messages: Array<{ role: "user" | "assistant"; content: string }>
): Promise<string> {
  const model = process.env.GROQ_MODEL?.trim() || "llama-3.3-70b-versatile";

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      temperature: 0.6,
      max_tokens: 1400,
      response_format: { type: "json_object" },
      messages: [{ role: "system", content: buildSystemPrompt() }, ...messages],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Groq API error (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  return data.choices?.[0]?.message?.content ?? "";
}

async function callClaude(
  apiKey: string,
  messages: Array<{ role: "user" | "assistant"; content: string }>
): Promise<string> {
  const client = new Anthropic({ apiKey });
  const model = process.env.ANTHROPIC_MODEL?.trim() || "claude-sonnet-4-20250514";

  const response = await client.messages.create({
    model,
    max_tokens: 1400,
    system: buildSystemPrompt(),
    messages,
  });

  const textBlock = response.content.find((block) => block.type === "text");
  return textBlock && "text" in textBlock ? textBlock.text : "";
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as TcmApiRequest;

    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: "Please include at least one chat message." },
        { status: 400 }
      );
    }

    const sanitizedMessages = body.messages
      .filter(
        (m) =>
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0
      )
      .slice(-24)
      .map((m) => ({
        role: m.role,
        content: m.content.trim().slice(0, 4000),
      }));

    if (sanitizedMessages.length === 0) {
      return NextResponse.json(
        { error: "Message cannot be empty." },
        { status: 400 }
      );
    }

    const latestUserMessage =
      [...sanitizedMessages].reverse().find((m) => m.role === "user")?.content ?? "";

    // 1. Hard deterministic safety net runs BEFORE any AI model
    const deterministicSafety = evaluateSafety(latestUserMessage);

    const groqKey = process.env.GROQ_API_KEY?.trim();
    const anthropicKey = process.env.ANTHROPIC_API_KEY?.trim();

    const activeGroq = groqKey && groqKey !== "your_groq_api_key_here";
    const activeClaude =
      anthropicKey && anthropicKey !== "your_anthropic_api_key_here";

    const activeMode: AiMode = activeGroq
      ? "groq"
      : activeClaude
        ? "claude"
        : "offline-demo";

    if (deterministicSafety?.severity === "urgent") {
      const urgentPayload: TcmApiResponse = {
        reply: `Thank you for telling me right away. ${deterministicSafety.guidance}\n\nPlease pause on TCM wellness suggestions for now and focus on getting medical care promptly. If someone is nearby, let them know how you're feeling.`,
        stage: "safety_alert",
        gatheredSymptoms: [],
        safetyAlert: deterministicSafety,
        summaryCard: null,
        mode: activeMode,
      };
      return NextResponse.json(urgentPayload);
    }

    // 2. Groq (free tier default)
    if (activeGroq) {
      const rawText = await callGroq(groqKey, sanitizedMessages);
      return NextResponse.json(
        buildResponsePayload(rawText, deterministicSafety, "groq")
      );
    }

    // 3. Optional Anthropic Claude fallback
    if (activeClaude) {
      const rawText = await callClaude(anthropicKey, sanitizedMessages);
      return NextResponse.json(
        buildResponsePayload(rawText, deterministicSafety, "claude")
      );
    }

    // 4. Local demo mode when no API key is configured yet
    return NextResponse.json(runOfflineDemo(sanitizedMessages, deterministicSafety));
  } catch (error) {
    console.error("TCM chat API error:", error);
    return NextResponse.json(
      {
        error:
          "Something went wrong reaching the TCM companion. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}
