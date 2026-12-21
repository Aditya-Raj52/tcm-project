import type { SafetyAlert } from "./types";

interface SafetyRule {
  id: string;
  label: string;
  severity: "urgent" | "caution";
  patterns: RegExp[];
  guidance: string;
}

/**
 * Deterministic safety rules evaluated BEFORE calling the AI model.
 * This acts as a hard safety net alongside the safety rules in the system prompt.
 */
const SAFETY_RULES: SafetyRule[] = [
  // --- URGENT RED FLAGS ---
  {
    id: "chest-pain",
    label: "Chest pain or pressure",
    severity: "urgent",
    patterns: [
      /\b(chest\s*pain|chest\s*pressure|crushing\s*chest|chest\s*feels?\s*heavy|pain\s*in\s*my\s*chest|pain\s*radiating\s*to\s*(my\s*)?(left\s*)?arm|pain\s*in\s*jaw)\b/i,
    ],
    guidance:
      "Chest pain or pressure needs immediate medical attention. Please seek urgent medical care or call emergency services right away rather than relying on TCM wellness suggestions.",
  },
  {
    id: "fainting",
    label: "Fainting or loss of consciousness",
    severity: "urgent",
    patterns: [
      /\b(faint(ed|ing)?|passed\s*out|black(ed|ing)?\s*out|loss\s*of\s*consciousness|collapsed)\b/i,
    ],
    guidance:
      "Fainting or blacking out can signal an urgent issue. Please get evaluated promptly by a doctor, or seek emergency care if you feel unwell right now.",
  },
  {
    id: "breathing",
    label: "Difficulty breathing",
    severity: "urgent",
    patterns: [
      /\b(can'?t\s*breathe|trouble\s*breathing|hard\s*to\s*breathe|gasping|severe\s*shortness\s*of\s*breath|short\s*of\s*breath\s*at\s*rest|lips?\s*turning\s*blue)\b/i,
    ],
    guidance:
      "Trouble breathing is a red flag that requires prompt medical evaluation. If it is sudden or severe, please seek emergency care immediately.",
  },
  {
    id: "neuro-emergency",
    label: "Possible neurological emergency",
    severity: "urgent",
    patterns: [
      /\b(worst\s*headache\s*of\s*my\s*life|thunderclap\s*headache|slurred\s*speech|face\s*drooping|one\s*side\s*(is\s*)?(weak|numb)|sudden\s*(vision\s*loss|confusion|blurry\s*vision))\b/i,
    ],
    guidance:
      "Sudden severe headache, confusion, slurred speech, weakness on one side, or vision changes require emergency medical care right away.",
  },
  {
    id: "bleeding",
    label: "Coughing or vomiting blood / severe bleeding",
    severity: "urgent",
    patterns: [
      /\b(coughing\s*up\s*blood|vomiting\s*blood|blood\s*in\s*(my\s*)?vomit|heavy\s*bleeding|won'?t\s*stop\s*bleeding|black\s*tarry\s*stool)\b/i,
    ],
    guidance:
      "Unexpected or heavy bleeding needs urgent medical attention. Please contact a doctor or go to urgent/emergency care.",
  },
  {
    id: "severe-abdomen",
    label: "Severe acute abdominal pain",
    severity: "urgent",
    patterns: [
      /\b(severe\s*(stomach|abdominal|belly)\s*pain|unbearable\s*(stomach|belly)\s*pain|sharp\s*lower\s*right\s*pain|rigid\s*abdomen)\b/i,
    ],
    guidance:
      "Severe or sharp abdominal pain should be checked by a healthcare professional right away to rule out acute causes.",
  },
  {
    id: "high-fever",
    label: "High fever or stiff neck",
    severity: "urgent",
    patterns: [
      /\b(fever\s*(of\s*)?(103|104|105|39\.5|40)|high\s*fever|stiff\s*neck\s*and\s*fever)\b/i,
    ],
    guidance:
      "A high fever (or fever with a stiff neck) warrants prompt medical evaluation. Please contact a doctor or urgent care.",
  },
  {
    id: "self-harm",
    label: "Thoughts of self-harm",
    severity: "urgent",
    patterns: [
      /\b(suicid(e|al)|kill\s*myself|want\s*to\s*die|hurt\s*myself|self[- ]harm)\b/i,
    ],
    guidance:
      "I'm really glad you spoke up, and you don't have to carry this alone. Please reach out to emergency services, a trusted person nearby, or a crisis helpline right away.",
  },

  // --- CAUTION FLAGS (doctor/pharmacist check-in, no harsh herbs) ---
  {
    id: "pregnancy",
    label: "Pregnancy, trying to conceive, or breastfeeding",
    severity: "caution",
    patterns: [
      /\b(pregnant|pregnancy|expecting\s*a\s*baby|trimester|trying\s*to\s*conceive|breastfeeding|nursing\s*my\s*baby|postpartum)\b/i,
    ],
    guidance:
      "Because you mentioned pregnancy or nursing, any herbs, strong teas, or dietary changes should be cleared with your OB, midwife, or doctor first.",
  },
  {
    id: "medications",
    label: "Prescription medications or herb interactions",
    severity: "caution",
    patterns: [
      /\b(blood\s*thinner|warfarin|coumadin|eliquis|xarelto|heparin|chemo(therapy)?|immunosuppressant|prescription\s*med|on\s*medication|taking\s*meds|antidepressant|ssri|insulin|thyroid\s*med|levothyroxine|beta\s*blocker|steroid)\b/i,
    ],
    guidance:
      "Since medications are involved, please double-check any herbs or concentrated teas with your doctor or pharmacist—some TCM ingredients can interact with prescriptions. Never stop a prescribed medication on your own.",
  },
  {
    id: "persistent-or-weight-loss",
    label: "Persistent symptoms or unexplained weight loss",
    severity: "caution",
    patterns: [
      /\b(unexplained\s*weight\s*loss|lost\s*\d+\s*(lbs?|pounds|kg)\s*without\s*trying|for\s*(months|years)|won'?t\s*go\s*away|getting\s*worse\s*every\s*day)\b/i,
    ],
    guidance:
      "Ongoing symptoms or unexplained weight changes deserve a check-in with your doctor so nothing important gets missed alongside gentle daily habits.",
  },
];

/**
 * Scans the latest user message (and optionally recent user messages)
 * for safety red flags or medical cautions.
 */
export function evaluateSafety(text: string): SafetyAlert | null {
  const matched = SAFETY_RULES.filter((rule) =>
    rule.patterns.some((pattern) => pattern.test(text))
  );

  if (matched.length === 0) return null;

  const urgentMatches = matched.filter((m) => m.severity === "urgent");
  if (urgentMatches.length > 0) {
    return {
      severity: "urgent",
      reasons: urgentMatches.map((m) => m.label),
      guidance: urgentMatches.map((m) => m.guidance).join(" "),
    };
  }

  return {
    severity: "caution",
    reasons: matched.map((m) => m.label),
    guidance: matched.map((m) => m.guidance).join(" "),
  };
}

/**
 * Returns a gentle disclaimer string displayed in the chat UI.
 */
export const APP_DISCLAIMER =
  "This companion explores Traditional Chinese Medicine (TCM) wellness concepts for learning and self-reflection. It is not medical advice, does not diagnose Western conditions, and never replaces a doctor or licensed practitioner.";
