"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Mic,
  MicOff,
  Moon,
  RotateCcw,
  SendHorizontal,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { APP_DISCLAIMER } from "@/lib/tcm/safety";
import type {
  AiMode,
  ChatMessage,
  ConversationStage,
  TcmApiResponse,
} from "@/lib/tcm/types";
import { BloomingFlowers } from "./BloomingFlowers";
import { SafetyBanner } from "./SafetyBanner";
import { SummaryCard } from "./SummaryCard";

const STARTER_PROMPTS = [
  "I feel cold all the time",
  "I can't sleep and my mind races",
  "My stomach bloats after eating",
  "I'm exhausted by 2pm every day",
  "I feel heavy and foggy lately",
  "I wake up warm and thirsty at night",
];

const STAGE_STEPS: Array<{ key: ConversationStage; label: string }> = [
  { key: "gathering", label: "Gathering clues" },
  { key: "pattern_check", label: "Pattern check" },
  { key: "summary", label: "Summary card" },
];

type ThemeMode = "light" | "dark";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

/** Renders simple inline bold (**text**) cleanly without dangerouslySetInnerHTML */
function FormattedText({ text }: { text: string }) {
  const paragraphs = text.split("\n");
  return (
    <div className="space-y-2 leading-relaxed">
      {paragraphs.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />;
        const segments = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={i} className="text-[15px]">
            {segments.map((seg, j) => {
              if (seg.startsWith("**") && seg.endsWith("**")) {
                return (
                  <strong
                    key={j}
                    className="font-semibold"
                    style={{ color: "var(--accent)" }}
                  >
                    {seg.slice(2, -2)}
                  </strong>
                );
              }
              return <span key={j}>{seg}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function ChatCompanion() {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stage, setStage] = useState<ConversationStage>("gathering");
  const [gatheredSymptoms, setGatheredSymptoms] = useState<string[]>([]);
  const [mode, setMode] = useState<AiMode | null>(null);

  // Voice typing state
  const [isListening, setIsListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const baseInputRef = useRef<string>("");

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  // Hydrate saved theme preference
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("tcm-theme");
      if (saved === "dark" || saved === "light") {
        setTheme(saved);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  // Apply data-theme attribute to <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem("tcm-theme", theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Clean up speech recognition on unmount
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  function stopVoiceTyping() {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsListening(false);
  }

  function toggleVoiceTyping() {
    setVoiceNote(null);

    if (isListening) {
      stopVoiceTyping();
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setVoiceNote(
        "Voice typing isn't supported in this browser. Try Chrome, Edge, or Safari."
      );
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    baseInputRef.current = input.trim();
    let finalTranscript = "";

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const piece = result[0]?.transcript ?? "";
        if (result.isFinal) {
          finalTranscript += `${piece} `;
        } else {
          interim += piece;
        }
      }
      const combined = [baseInputRef.current, finalTranscript.trim(), interim.trim()]
        .filter(Boolean)
        .join(" ");
      setInput(combined);
    };

    recognition.onerror = (event: { error: string }) => {
      if (event.error === "not-allowed") {
        setVoiceNote(
          "Microphone access was blocked. Allow mic permission in your browser to use voice typing."
        );
      } else if (event.error !== "aborted" && event.error !== "no-speech") {
        setVoiceNote("Voice typing paused — tap the mic to try again.");
      }
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    try {
      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setVoiceNote("Couldn't start voice typing. Please try again.");
      setIsListening(false);
    }
  }

  async function sendMessage(textOverride?: string) {
    if (isListening) stopVoiceTyping();

    const content = (textOverride ?? input).trim();
    if (!content || isLoading) return;

    setError(null);
    setVoiceNote(null);
    setInput("");

    const userMessage: ChatMessage = {
      id: makeId(),
      role: "user",
      content,
      timestamp: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = (await response.json()) as TcmApiResponse & { error?: string };

      if (!response.ok) {
        throw new Error(data.error || "Could not get a reply right now.");
      }

      const assistantMessage: ChatMessage = {
        id: makeId(),
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toISOString(),
        stage: data.stage,
        gatheredSymptoms: data.gatheredSymptoms,
        safetyAlert: data.safetyAlert,
        summaryCard: data.summaryCard,
        mode: data.mode,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setStage(data.stage);
      setMode(data.mode);
      if (data.gatheredSymptoms?.length) {
        setGatheredSymptoms((prev) =>
          Array.from(new Set([...prev, ...data.gatheredSymptoms]))
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleReset() {
    if (isListening) stopVoiceTyping();
    setMessages([]);
    setInput("");
    setError(null);
    setVoiceNote(null);
    setStage("gathering");
    setGatheredSymptoms([]);
    inputRef.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  }

  const activeStepIndex =
    stage === "summary" ? 2 : stage === "pattern_check" ? 1 : 0;

  return (
    <div className="app-canvas relative">
      {/* Blooming floral artwork (Lily, Rose, Hibiscus, Gulmohar) */}
      <BloomingFlowers theme={theme} subtle={messages.length > 0} />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col px-5 py-6 sm:px-8 sm:py-8">
        {/* Top utility bar (minimal, zero box around title) */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
            {mode && (
              <span style={{ color: "var(--accent)" }}>
                {mode === "groq"
                  ? "Groq live"
                  : mode === "claude"
                    ? "Claude live"
                    : "Demo mode"}
              </span>
            )}
          </div>

          <div className="flex items-center gap-5">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs uppercase tracking-[0.14em] transition-opacity hover:opacity-70"
                style={{ color: "var(--text-secondary)" }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                New chat
              </button>
            )}

            <button
              type="button"
              onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs uppercase tracking-[0.14em] transition-opacity hover:opacity-70"
              style={{ color: "var(--text-primary)" }}
            >
              {theme === "light" ? (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span>Light</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Floating open logo & title — NO box covering it */}
        <header className="mt-3 text-center sm:mt-4">
          {/* Uploaded botanical hands logo */}
          <div className="mx-auto mb-2 flex justify-center">
            <img
              src="/tcm-logo.png"
              alt="Hands cradling traditional Chinese medicine botanicals"
              className={`h-24 w-auto object-contain transition-all duration-500 sm:h-32 ${
                theme === "dark"
                  ? "brightness-110 contrast-105 drop-shadow-[0_0_24px_rgba(229,106,79,0.28)]"
                  : "mix-blend-multiply"
              }`}
            />
          </div>

          <h1 className="leading-none">
            <span
              className="block text-5xl font-normal sm:text-6xl"
              style={{
                fontFamily: "var(--font-script)",
                color: "var(--accent)",
              }}
            >
              Heal yourself with
            </span>
            <span
              className="mt-1.5 block font-serif text-2xl font-semibold uppercase tracking-[0.14em] sm:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              THE CHINESE MEDICINE
            </span>
          </h1>
          <div
            className="mx-auto mt-4 h-px w-24"
            style={{ backgroundColor: "var(--hairline)" }}
          />
        </header>

        {/* Minimal inline progress indicator during conversation */}
        {messages.length > 0 && stage !== "safety_alert" && (
          <div
            className="mt-5 flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 text-xs"
            style={{ borderColor: "var(--hairline)" }}
          >
            <div className="flex items-center gap-3">
              {STAGE_STEPS.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                const isDone = idx < activeStepIndex;
                return (
                  <span
                    key={step.key}
                    className={`tracking-[0.08em] uppercase transition-colors ${
                      isActive ? "border-b pb-0.5 font-semibold" : ""
                    }`}
                    style={{
                      color: isActive
                        ? "var(--accent)"
                        : isDone
                          ? "var(--text-primary)"
                          : "var(--text-muted)",
                      borderColor: isActive ? "var(--accent)" : "transparent",
                    }}
                  >
                    {step.label}
                  </span>
                );
              })}
            </div>

            {gatheredSymptoms.length > 0 && (
              <p
                className="text-[11px]"
                style={{ color: "var(--text-muted)" }}
              >
                {gatheredSymptoms.slice(0, 4).join(" · ")}
                {gatheredSymptoms.length > 4
                  ? ` +${gatheredSymptoms.length - 4}`
                  : ""}
              </p>
            )}
          </div>
        )}

        {/* Main canvas */}
        <main className="mt-6 flex flex-1 flex-col pb-8">
          {messages.length === 0 ? (
            <div className="my-auto flex flex-col items-center py-6 text-center">
              <p
                className="max-w-md text-sm leading-relaxed sm:text-[15px]"
                style={{ color: "var(--text-secondary)" }}
              >
                Tap a feeling below, type in your own words, or use the
                microphone to speak. We&apos;ll explore it gently through TCM
                patterns and finish with a warm reflection summary.
              </p>

              {/* Flat hairline starter prompts — click to enter & send immediately */}
              <div className="mt-8 grid w-full max-w-xl grid-cols-1 gap-x-10 sm:grid-cols-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="group flex cursor-pointer items-center justify-between border-b py-3.5 text-left text-[15px] transition-colors"
                    style={{
                      borderColor: "var(--hairline)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      {prompt}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 opacity-45 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                      style={{ color: "var(--accent)" }}
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    {isUser ? (
                      <div
                        className="max-w-[88%] border-r-2 px-4 py-2.5 sm:max-w-[80%]"
                        style={{
                          backgroundColor: "var(--user-bubble)",
                          borderColor: "var(--accent)",
                          color: "var(--text-primary)",
                        }}
                      >
                        <p className="text-[15px] leading-relaxed">
                          {msg.content}
                        </p>
                      </div>
                    ) : (
                      <div
                        className="w-full max-w-[96%] space-y-3 border-l pl-4 sm:max-w-[90%]"
                        style={{
                          borderColor: "var(--hairline)",
                          color: "var(--text-primary)",
                        }}
                      >
                        {msg.safetyAlert && (
                          <SafetyBanner alert={msg.safetyAlert} />
                        )}
                        <FormattedText text={msg.content} />
                      </div>
                    )}

                    {!isUser && msg.summaryCard && (
                      <div className="w-full">
                        <SummaryCard card={msg.summaryCard} />
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div
                  className="flex items-center gap-2.5 border-l pl-4 text-sm"
                  style={{
                    borderColor: "var(--hairline)",
                    color: "var(--text-muted)",
                  }}
                >
                  <span className="flex gap-1">
                    <span
                      className="h-1.5 w-1.5 animate-pulse"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                    <span
                      className="h-1.5 w-1.5 animate-pulse [animation-delay:150ms]"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                    <span
                      className="h-1.5 w-1.5 animate-pulse [animation-delay:300ms]"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                  </span>
                  <span>Reflecting gently...</span>
                </div>
              )}

              {error && (
                <div
                  className="border-l-2 px-4 py-2.5 text-sm"
                  style={{
                    borderColor: "var(--alert-urgent-border)",
                    backgroundColor: "var(--alert-urgent-bg)",
                    color: "var(--alert-urgent-text)",
                  }}
                >
                  {error}
                </div>
              )}
            </div>
          )}
          <div ref={bottomRef} />
        </main>

        {/* Flat hairline composer with Voice Typing */}
        <footer className="sticky bottom-0 mt-auto pb-2 pt-3">
          {isListening && (
            <p
              className="mb-1.5 flex items-center gap-2 text-xs font-medium tracking-wide"
              style={{ color: "var(--mic-live)" }}
            >
              <span
                className="h-2 w-2 animate-ping"
                style={{ backgroundColor: "var(--mic-live)" }}
              />
              Listening... speak naturally and tap the mic when done.
            </p>
          )}

          {voiceNote && (
            <p
              className="mb-1.5 text-xs"
              style={{ color: "var(--alert-caution-text)" }}
            >
              {voiceNote}
            </p>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
            className="flex items-end gap-3 border-b-2 px-1 py-2 backdrop-blur-[2px]"
            style={{
              borderColor: isListening ? "var(--mic-live)" : "var(--hairline)",
              backgroundColor: "var(--surface-tint)",
            }}
          >
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Share how you're feeling — or tap the mic to speak..."
              disabled={isLoading}
              className="max-h-36 flex-1 resize-none bg-transparent px-2 py-1.5 text-[15px] focus:outline-none disabled:opacity-60"
              style={{ color: "var(--text-primary)" }}
            />

            <button
              type="button"
              onClick={toggleVoiceTyping}
              disabled={isLoading}
              aria-label={isListening ? "Stop voice typing" : "Start voice typing"}
              title={isListening ? "Stop voice typing" : "Voice typing"}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center transition-opacity hover:opacity-75 disabled:opacity-40"
              style={{
                color: isListening ? "var(--mic-live)" : "var(--text-secondary)",
              }}
            >
              {isListening ? (
                <MicOff className="h-4.5 w-4.5" />
              ) : (
                <Mic className="h-4.5 w-4.5" />
              )}
            </button>

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center transition-opacity hover:opacity-75 disabled:cursor-not-allowed disabled:opacity-30"
              style={{ color: "var(--accent)" }}
            >
              <SendHorizontal className="h-4.5 w-4.5" />
            </button>
          </form>

          <p
            className="mt-2.5 flex items-start gap-1.5 text-[11px] leading-snug"
            style={{ color: "var(--text-muted)" }}
          >
            <ShieldCheck
              className="mt-0.5 h-3.5 w-3.5 shrink-0"
              style={{ color: "var(--accent)" }}
            />
            <span>{APP_DISCLAIMER}</span>
          </p>
        </footer>
      </div>
    </div>
  );
}
