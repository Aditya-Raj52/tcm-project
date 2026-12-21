"use client";

import { useEffect, useRef, useState } from "react";
import {
  Leaf,
  RotateCcw,
  SendHorizontal,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { APP_DISCLAIMER } from "@/lib/tcm/safety";
import type {
  ChatMessage,
  ConversationStage,
  TcmApiResponse,
} from "@/lib/tcm/types";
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
                  <strong key={j} className="font-semibold text-[#263026]">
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
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stage, setStage] = useState<ConversationStage>("gathering");
  const [gatheredSymptoms, setGatheredSymptoms] = useState<string[]>([]);
  const [mode, setMode] = useState<"claude" | "offline-demo" | null>(null);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function sendMessage(textOverride?: string) {
    const content = (textOverride ?? input).trim();
    if (!content || isLoading) return;

    setError(null);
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
    setMessages([]);
    setInput("");
    setError(null);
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
    stage === "summary"
      ? 2
      : stage === "pattern_check"
        ? 1
        : 0;

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-4 py-4 sm:px-6 sm:py-6">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6ddd0] bg-[#fffdf9]/90 px-4 py-3 shadow-xs backdrop-blur-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4f6f52] text-[#faf6f0] shadow-xs">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-lg font-semibold leading-tight text-[#273228]">
                Warmth &amp; Balance
              </h1>
              {mode === "offline-demo" && (
                <span className="rounded-full border border-[#e5d5b7] bg-[#fcf4e4] px-2 py-0.5 text-[11px] font-medium text-[#8a6024]">
                  Demo mode
                </span>
              )}
              {mode === "claude" && (
                <span className="rounded-full border border-[#c9dac4] bg-[#eef5ec] px-2 py-0.5 text-[11px] font-medium text-[#3f5f42]">
                  Claude live
                </span>
              )}
            </div>
            <p className="text-xs text-[#6e665a]">
              Your gentle Traditional Chinese Medicine companion
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#ddd3c4] bg-[#faf6f0] px-3 py-1.5 text-xs font-medium text-[#534c42] transition hover:bg-[#f0e9dd]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New chat
            </button>
          )}
        </div>
      </header>

      {/* Progress bar & gathered symptoms */}
      {messages.length > 0 && stage !== "safety_alert" && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-1.5">
            {STAGE_STEPS.map((step, idx) => {
              const isDone = idx < activeStepIndex;
              const isActive = idx === activeStepIndex;
              return (
                <div key={step.key} className="flex items-center gap-1.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition ${
                      isActive
                        ? "bg-[#4f6f52] text-white"
                        : isDone
                          ? "bg-[#dce7d8] text-[#3a543c]"
                          : "bg-[#ede6da] text-[#7a7165]"
                    }`}
                  >
                    {step.label}
                  </span>
                  {idx < STAGE_STEPS.length - 1 && (
                    <span className="h-px w-3 bg-[#d8cfc2]" />
                  )}
                </div>
              );
            })}
          </div>

          {gatheredSymptoms.length > 0 && (
            <div className="flex flex-wrap items-center gap-1">
              {gatheredSymptoms.slice(0, 4).map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-[#e3dacb] bg-[#fffdf9] px-2 py-0.5 text-[11px] text-[#5e564a]"
                >
                  {s}
                </span>
              ))}
              {gatheredSymptoms.length > 4 && (
                <span className="text-[11px] text-[#7c7366]">
                  +{gatheredSymptoms.length - 4} more
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* Main chat canvas */}
      <main className="mt-4 flex flex-1 flex-col gap-4 pb-6">
        {messages.length === 0 ? (
          <div className="my-auto flex flex-col items-center py-8 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d7e2d3] bg-[#eef4ec] text-[#4f6f52]">
              <Sparkles className="h-7 w-7" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#2a332a] sm:text-3xl">
              How is your body feeling today?
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#645c50]">
              Share a simple symptom in your own words. We&apos;ll look at it gently
              through Traditional Chinese Medicine concepts, ask a few calming
              follow-up questions, and finish with a warm summary card.
            </p>

            <div className="mt-6 grid w-full max-w-xl grid-cols-1 gap-2 sm:grid-cols-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendMessage(prompt)}
                  className="rounded-xl border border-[#e4dbce] bg-[#fffdf9] px-3.5 py-2.5 text-left text-sm text-[#3f3a32] shadow-xs transition hover:border-[#b7c8b2] hover:bg-[#f4f7f2]"
                >
                  &ldquo;{prompt}&rdquo;
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[92%] rounded-2xl px-4 py-3 sm:max-w-[85%] ${
                      isUser
                        ? "bg-[#4f6f52] text-[#faf6f0] shadow-xs"
                        : "border border-[#e6ddd0] bg-[#fffdf9] text-[#2c2a26] shadow-xs"
                    }`}
                  >
                    {isUser ? (
                      <p className="text-[15px] leading-relaxed">{msg.content}</p>
                    ) : (
                      <div className="space-y-3">
                        {msg.safetyAlert && (
                          <SafetyBanner alert={msg.safetyAlert} />
                        )}
                        <FormattedText text={msg.content} />
                      </div>
                    )}
                  </div>

                  {!isUser && msg.summaryCard && (
                    <div className="w-full max-w-[98%] sm:max-w-[94%]">
                      <SummaryCard card={msg.summaryCard} />
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-start">
                <div className="flex items-center gap-2 rounded-2xl border border-[#e6ddd0] bg-[#fffdf9] px-4 py-3 text-sm text-[#6d6558] shadow-xs">
                  <span className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#7c9473] [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#7c9473] [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#7c9473]" />
                  </span>
                  <span>Reflecting gently...</span>
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-[#e6b8b8] bg-[#fdf2f2] px-4 py-2.5 text-sm text-[#7a2828]">
                {error}
              </div>
            )}
          </div>
        )}
        <div ref={bottomRef} />
      </main>

      {/* Composer */}
      <footer className="sticky bottom-3 mt-auto space-y-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage();
          }}
          className="flex items-end gap-2 rounded-2xl border border-[#ddd3c4] bg-[#fffdf9] p-2 shadow-sm focus-within:border-[#7c9473] focus-within:ring-2 focus-within:ring-[#7c9473]/20"
        >
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Share how you're feeling or answer the follow-up..."
            disabled={isLoading}
            className="max-h-36 flex-1 resize-none bg-transparent px-2.5 py-2 text-[15px] text-[#2c2a26] placeholder:text-[#968d80] focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Send message"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4f6f52] text-[#faf6f0] transition hover:bg-[#3f5a42] disabled:cursor-not-allowed disabled:bg-[#c8cfc5]"
          >
            <SendHorizontal className="h-4 w-4" />
          </button>
        </form>

        <p className="flex items-start gap-1.5 px-1 text-[11px] leading-snug text-[#787063]">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6e8a6b]" />
          <span>{APP_DISCLAIMER}</span>
        </p>
      </footer>
    </div>
  );
}
