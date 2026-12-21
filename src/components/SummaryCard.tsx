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
  tint,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
  tint: string;
}) {
  if (items.length === 0) return null;
  return (
    <div className={`rounded-xl border border-[#ece3d6] p-3.5 ${tint}`}>
      <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#4b453c]">
        {icon}
        {title}
      </h4>
      <ul className="space-y-1.5 text-sm leading-relaxed text-[#3a3630]">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7c9473]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SummaryCard({ card }: { card: TcmSummaryCard }) {
  return (
    <div className="mt-3 overflow-hidden rounded-2xl border border-[#d7cfc0] bg-[#fffdf9] shadow-sm">
      {/* Header */}
      <div className="border-b border-[#e9e0d3] bg-gradient-to-r from-[#eef3eb] via-[#f7f3eb] to-[#f7ede4] px-5 py-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4f6f52]">
          <Sparkles className="h-3.5 w-3.5" />
          TCM Reflection Summary
        </div>
        <h3 className="mt-1 font-serif text-xl font-semibold text-[#2a332a]">
          {card.likelyPattern}
        </h3>
        <p className="mt-1 text-xs text-[#645d52]">{card.confidenceNote}</p>

        {card.alternativePatterns.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-[#5b554c]">
            <span className="font-medium">Also worth keeping in mind:</span>
            {card.alternativePatterns.map((alt) => (
              <span
                key={alt}
                className="rounded-full border border-[#dfd6c7] bg-white/70 px-2.5 py-0.5"
              >
                {alt}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="space-y-3 p-4 sm:p-5">
        {card.symptomsNoted.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-[#6b6357]">
              Clues noted:
            </span>
            {card.symptomsNoted.map((symptom) => (
              <span
                key={symptom}
                className="rounded-full bg-[#efeae1] px-2.5 py-1 text-xs font-medium text-[#464138]"
              >
                {symptom}
              </span>
            ))}
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <SectionList
            icon={<Utensils className="h-3.5 w-3.5 text-[#5a7659]" />}
            title="Foods to favor"
            items={card.foodsToFavor}
            tint="bg-[#f9fbf8]"
          />
          <SectionList
            icon={<Coffee className="h-3.5 w-3.5 text-[#b06d44]" />}
            title="Gentle teas & warmers"
            items={card.teasAndWarmers}
            tint="bg-[#fcf8f3]"
          />
          <SectionList
            icon={<Leaf className="h-3.5 w-3.5 text-[#5a7659]" />}
            title="Daily habits"
            items={card.dailyHabits}
            tint="bg-[#f9fbf8]"
          />
          <SectionList
            icon={<MinusCircle className="h-3.5 w-3.5 text-[#9c6443]" />}
            title="Ease back on"
            items={card.thingsToEaseBackOn}
            tint="bg-[#fcf7f2]"
          />
        </div>

        {card.bookConcepts.length > 0 && (
          <div className="rounded-xl border border-[#e3dacb] bg-[#f7f2e9] px-3.5 py-3 text-sm text-[#433c33]">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#70583c]">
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
          <div className="rounded-xl border border-[#eadcc6] bg-[#fefaf2] px-3.5 py-3 text-sm text-[#5c4829]">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#8c6122]">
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

        <p className="flex items-center gap-2 pt-1 text-xs italic text-[#6b6357]">
          <Feather className="h-3.5 w-3.5 shrink-0 text-[#7c9473]" />
          {card.gentleNote}
        </p>
      </div>
    </div>
  );
}
