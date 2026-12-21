import { BOOK_SOURCE, CORE_TCM_PATTERNS, type TcmPatternEntry } from "./knowledge";
import type { SafetyAlert, TcmApiResponse, TcmSummaryCard } from "./types";

const PATTERN_KEYWORDS: Record<string, RegExp[]> = {
  "yang-deficiency": [
    /\bcold\b/i,
    /\bchilly\b/i,
    /\bfreezing\b/i,
    /\byang\b/i,
    /\bhands?\s*(and|&)\s*feet\b/i,
    /\bshiver/i,
  ],
  "qi-deficiency": [
    /\btired\b/i,
    /\bexhaust/i,
    /\bfatigue/i,
    /\bdrained\b/i,
    /\b2\s*pm\b/i,
    /\bafternoon\b/i,
    /\benergy\b/i,
    /\bbloat/i,
    /\bstomach\b/i,
    /\bdigest/i,
  ],
  "liver-qi-stagnation": [
    /\bstress/i,
    /\birritab/i,
    /\bsnap/i,
    /\btense\b/i,
    /\btight/i,
    /\bribs?\b/i,
    /\bshoulder/i,
    /\bsigh/i,
    /\bpms\b/i,
    /\bfrustrat/i,
  ],
  "yin-deficiency": [
    /\bhot\s*at\s*night\b/i,
    /\bnight\s*sweat/i,
    /\bdry\b/i,
    /\bthirsty\b/i,
    /\bwarm\s*palm/i,
    /\b3\s*am\b/i,
    /\byin\b/i,
    /\bsleep\b/i,
    /\binsomnia\b/i,
    /\bracing\s*mind\b/i,
  ],
  "blood-deficiency": [
    /\bdizz/i,
    /\blightheaded\b/i,
    /\bpale\b/i,
    /\blight\s*period/i,
    /\bbrittle\s*nail/i,
    /\bdry\s*eyes?\b/i,
    /\bvivid\s*dream/i,
  ],
  "dampness-spleen": [
    /\bheavy\b/i,
    /\bfog/i,
    /\bsluggish\b/i,
    /\bhumid/i,
    /\bdamp/i,
    /\bthick\s*(tongue|coat)/i,
    /\bpuffy\b/i,
  ],
};

function detectPattern(allUserText: string): TcmPatternEntry {
  let best = CORE_TCM_PATTERNS[0];
  let bestScore = -1;

  for (const pattern of CORE_TCM_PATTERNS) {
    const regexes = PATTERN_KEYWORDS[pattern.id] ?? [];
    const score = regexes.reduce((sum, r) => sum + (r.test(allUserText) ? 1 : 0), 0);
    if (score > bestScore) {
      bestScore = score;
      best = pattern;
    }
  }
  return best;
}

function extractSimpleSymptoms(allUserText: string): string[] {
  const candidates: Array<{ regex: RegExp; label: string }> = [
    { regex: /\bcold|chilly|freezing\b/i, label: "Feeling cold" },
    { regex: /\bhands?\s*(and|&)\s*feet\b/i, label: "Cold hands/feet" },
    { regex: /\btired|exhaust|fatigue|drained\b/i, label: "Low energy / fatigue" },
    { regex: /\bsleep|insomnia|racing\s*mind|3\s*am\b/i, label: "Sleep changes" },
    { regex: /\bbloat|stomach|digest|appetite\b/i, label: "Digestion / bloating" },
    { regex: /\bdry|thirsty\b/i, label: "Dryness or thirst" },
    { regex: /\bhot\s*at\s*night|night\s*sweat|warm\s*palm\b/i, label: "Night warmth / heat" },
    { regex: /\bstress|irritab|tense|tight|snap\b/i, label: "Tension / stress" },
    { regex: /\bheavy|fog|sluggish|humid\b/i, label: "Heaviness / brain fog" },
    { regex: /\bdizz|lightheaded\b/i, label: "Dizziness on standing" },
    { regex: /\bpale\s*tongue|white\s*coat|red\s*tongue|teeth\s*marks?\b/i, label: "Tongue cue noted" },
    { regex: /\bperiod|cycle|pms\b/i, label: "Menstrual cycle cue" },
  ];

  return candidates.filter((c) => c.regex.test(allUserText)).map((c) => c.label);
}

function buildDemoSummaryCard(
  pattern: TcmPatternEntry,
  symptoms: string[],
  safetyAlert: SafetyAlert | null
): TcmSummaryCard {
  const others = CORE_TCM_PATTERNS.filter((p) => p.id !== pattern.id)
    .slice(0, 2)
    .map((p) => p.shortLabel);

  const bookLine = BOOK_SOURCE.notesReady
    ? `${BOOK_SOURCE.title}: ${pattern.bookConceptHook}`
    : `Look up in your book: ${pattern.bookConceptHook}`;

  const doctorNotes = [
    "If these feelings persist for several weeks, intensify, or disrupt daily life, check in with a doctor.",
    "Persistent fatigue, dizziness, or feeling unusually cold can also be worth basic routine labs (like thyroid or iron).",
  ];

  if (safetyAlert?.severity === "caution") {
    doctorNotes.unshift(safetyAlert.guidance);
  }

  return {
    likelyPattern: pattern.name,
    confidenceNote:
      "Gentle demo impression based on what you shared — not a medical diagnosis.",
    alternativePatterns: others,
    symptomsNoted: symptoms.length > 0 ? symptoms : pattern.commonClues.slice(0, 3),
    foodsToFavor: pattern.foodsToFavor,
    teasAndWarmers:
      safetyAlert?.severity === "caution"
        ? [
            "Keep any tea very mild (e.g., plain warm water or light food-grade options) until cleared by your doctor/pharmacist.",
          ]
        : pattern.teasAndWarmers,
    dailyHabits: pattern.dailyHabits,
    thingsToEaseBackOn: pattern.thingsToEaseBackOn,
    bookConcepts: [bookLine],
    whenToSeeDoctor: doctorNotes,
    gentleNote:
      "Pick just one small, comforting shift to try for a few days and notice how your body responds.",
  };
}

/**
 * Offline demo responder used when ANTHROPIC_API_KEY is not set in .env.local.
 * Lets you experience the full Phase 1-3 conversation flow immediately.
 */
export function runOfflineDemo(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  safetyAlert: SafetyAlert | null
): TcmApiResponse {
  const userMessages = messages.filter((m) => m.role === "user");
  const allUserText = userMessages.map((m) => m.content).join(" ");
  const lastUserText = userMessages[userMessages.length - 1]?.content ?? "";
  const turnCount = userMessages.length;

  const pattern = detectPattern(allUserText);
  const gatheredSymptoms = extractSimpleSymptoms(allUserText);
  const wantsSummaryNow =
    /\b(summary|suggest|recommend|what\s+should\s+i\s+(do|eat|drink)|tea|foods?)\b/i.test(
      lastUserText
    );

  // Urgent safety alert always takes priority
  if (safetyAlert?.severity === "urgent") {
    return {
      reply: `Thank you for telling me right away. ${safetyAlert.guidance}\n\nPlease step away from wellness suggestions for now and get checked by a medical professional as soon as possible. If you're alone, consider letting someone nearby know how you're feeling.`,
      stage: "safety_alert",
      gatheredSymptoms,
      safetyAlert,
      summaryCard: null,
      mode: "offline-demo",
    };
  }

  const cautionPrefix =
    safetyAlert?.severity === "caution"
      ? `One gentle note first: ${safetyAlert.guidance}\n\n`
      : "";

  // Turn 1: Gather more clues with gentle follow-ups
  if (turnCount === 1 && !wantsSummaryNow) {
    return {
      reply: `${cautionPrefix}That sounds uncomfortable, and thank you for sharing it so clearly. In Traditional Chinese Medicine, what you're describing can sometimes hint at a **${pattern.shortLabel}** pattern — ${pattern.coreIdea.toLowerCase()}\n\nBefore I jump to suggestions, a few quick questions help me see the fuller picture:\n${pattern.followUpQuestions.map((q) => `• ${q}`).join("\n")}\n\n(No need to answer all of them—just share whatever feels easiest, or mention your sleep or tongue color if you've noticed.)`,
      stage: "gathering",
      gatheredSymptoms,
      safetyAlert,
      summaryCard: null,
      mode: "offline-demo",
    };
  }

  // Turn 2: Brief pattern check unless they explicitly ask for suggestions
  if (turnCount === 2 && !wantsSummaryNow) {
    return {
      reply: `${cautionPrefix}Thank you—that paints a much clearer picture! Putting those clues together, it really does lean gently toward **${pattern.name}**.\n\nJust one quick check before I put together your summary card:\n• Have you noticed anything about your tongue in natural light (pale, red, thin white coat, or thicker coat)?\n• Are you taking any regular medications, pregnant, or noticing how long this has been going on?`,
      stage: "pattern_check",
      gatheredSymptoms,
      safetyAlert,
      summaryCard: null,
      mode: "offline-demo",
    };
  }

  // Turn 3+ or explicit request: deliver summary card
  const summaryCard = buildDemoSummaryCard(pattern, gatheredSymptoms, safetyAlert);
  return {
    reply: `${cautionPrefix}Here is a gentle summary based on everything you shared. It leans toward **${pattern.name}** — ${pattern.coreIdea}\n\nI've put together a summary card below with simple foods, warmers, daily habits, and concepts to explore in your book. You don't have to do everything at once—just start with the one habit that feels kindest and easiest today.`,
    stage: "summary",
    gatheredSymptoms,
    safetyAlert,
    summaryCard,
    mode: "offline-demo",
  };
}
