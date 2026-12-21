"use client";

import {
  BookOpen,
  Coffee,
  Feather,
  Leaf,
  MinusCircle,
  Sparkles,
  Stethoscope,
  Utensils,
} from "lucide-react";
import type { TcmSummaryCard } from "@/lib/tcm/types";

function SectionList({
  icon,
  title,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
}) {
  if (items.length === 0) return null;
  return (
    <div
      className="border-t pt-3"
      style={{ borderColor: "var(--hairline)" }}
    >
      <h4
        className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]"
        style={{ color: "var(--accent)" }}
      >
        {icon}
        {title}
      </h4>
      <ul
        className="space-y-1.5 text-sm leading-relaxed"
        style={{ color: "var(--text-primary)" }}
      >
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2.5">
            <span
              className="mt-2 h-1 w-1 shrink-0"
              style={{ backgroundColor: "var(--accent)" }}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SummaryCard({ card }: { card: TcmSummaryCard }) {
  return (
    <div
      className="mt-5 border-t-2 border-b pt-4 pb-5"
      style={{
        borderTopColor: "var(--accent)",
        borderBottomColor: "var(--hairline)",
        backgroundColor: "var(--surface-tint)",
      }}
    >
      <div className="px-4 sm:px-5">
        <div
          className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: "var(--accent)" }}
        >
          <Sparkles className="h-3.5 w-3.5" />
          TCM Reflection Summary
        </div>
        <h3
          className="mt-1 font-serif text-2xl font-semibold sm:text-3xl"
          style={{ color: "var(--text-primary)" }}
        >
          {card.likelyPattern}
        </h3>
        <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>
          {card.confidenceNote}
        </p>

        {card.alternativePatterns.length > 0 && (
          <p
            className="mt-2 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            <span className="font-medium">Also worth keeping in mind: </span>
            {card.alternativePatterns.join(" · ")}
          </p>
        )}

        {card.symptomsNoted.length > 0 && (
          <p
            className="mt-3 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            <span className="font-semibold uppercase tracking-[0.12em]">
              Clues noted:{" "}
            </span>
            {card.symptomsNoted.join(" · ")}
          </p>
        )}

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <SectionList
            icon={<Utensils className="h-3.5 w-3.5" />}
            title="Foods to favor"
            items={card.foodsToFavor}
          />
          <SectionList
            icon={<Coffee className="h-3.5 w-3.5" />}
            title="Gentle teas & warmers"
            items={card.teasAndWarmers}
          />
          <SectionList
            icon={<Leaf className="h-3.5 w-3.5" />}
            title="Daily habits"
            items={card.dailyHabits}
          />
          <SectionList
            icon={<MinusCircle className="h-3.5 w-3.5" />}
            title="Ease back on"
            items={card.thingsToEaseBackOn}
          />
        </div>

        {card.bookConcepts.length > 0 && (
          <div
            className="mt-5 border-t pt-3 text-sm"
            style={{
              borderColor: "var(--hairline)",
              color: "var(--text-primary)",
            }}
          >
            <div
              className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: "var(--accent-peach)" }}
            >
              <BookOpen className="h-3.5 w-3.5" />
              In her TCM book
            </div>
            <ul className="space-y-1">
              {card.bookConcepts.map((c, idx) => (
                <li key={idx}>{c}</li>
              ))}
            </ul>
          </div>
        )}

        {card.whenToSeeDoctor.length > 0 && (
          <div
            className="mt-4 border-l-2 px-3.5 py-2 text-sm"
            style={{
              borderColor: "var(--alert-caution-border)",
              backgroundColor: "var(--alert-caution-bg)",
              color: "var(--alert-caution-text)",
            }}
          >
            <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]">
              <Stethoscope className="h-3.5 w-3.5" />
              When to check with a doctor
            </div>
            <ul className="space-y-1">
              {card.whenToSeeDoctor.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <p
          className="mt-4 flex items-center gap-2 text-xs italic"
          style={{ color: "var(--text-secondary)" }}
        >
          <Feather className="h-3.5 w-3.5 shrink-0" />
          {card.gentleNote}
        </p>
      </div>
    </div>
  );
}
