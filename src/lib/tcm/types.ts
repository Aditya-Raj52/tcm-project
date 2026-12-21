export type ConversationStage =
  | "gathering"
  | "pattern_check"
  | "summary"
  | "safety_alert";

export type SafetySeverity = "urgent" | "caution";

export interface SafetyAlert {
  severity: SafetySeverity;
  reasons: string[];
  guidance: string;
}

export interface TcmSummaryCard {
  likelyPattern: string;
  confidenceNote: string;
  alternativePatterns: string[];
  symptomsNoted: string[];
  foodsToFavor: string[];
  teasAndWarmers: string[];
  dailyHabits: string[];
  thingsToEaseBackOn: string[];
  bookConcepts: string[];
  whenToSeeDoctor: string[];
  gentleNote: string;
}

export type AiMode = "groq" | "claude" | "offline-demo";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  stage?: ConversationStage;
  gatheredSymptoms?: string[];
  safetyAlert?: SafetyAlert | null;
  summaryCard?: TcmSummaryCard | null;
  mode?: AiMode;
}

export interface TcmApiRequest {
  messages: Array<{ role: "user" | "assistant"; content: string }>;
}

export interface TcmApiResponse {
  reply: string;
  stage: ConversationStage;
  gatheredSymptoms: string[];
  safetyAlert: SafetyAlert | null;
  summaryCard: TcmSummaryCard | null;
  mode: AiMode;
}
