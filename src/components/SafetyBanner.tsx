"use client";

import { AlertTriangle, ShieldAlert } from "lucide-react";
import type { SafetyAlert } from "@/lib/tcm/types";

export function SafetyBanner({ alert }: { alert: SafetyAlert }) {
  const isUrgent = alert.severity === "urgent";

  return (
    <div
      role="alert"
      className={`rounded-2xl border px-4 py-3.5 text-sm shadow-sm ${
        isUrgent
          ? "border-[#e6b8b8] bg-[#fdf2f2] text-[#7a2828]"
          : "border-[#ebd2a4] bg-[#fef9ec] text-[#6f4b18]"
      }`}
    >
      <div className="flex items-start gap-2.5">
        {isUrgent ? (
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#b44343]" />
        ) : (
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#b37421]" />
        )}
        <div className="space-y-1">
          <p className="font-semibold">
            {isUrgent
              ? "Please seek prompt medical care"
              : "Gentle medical check-in note"}
          </p>
          <p className="leading-relaxed opacity-95">{alert.guidance}</p>
          {alert.reasons.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {alert.reasons.map((reason) => (
                <span
                  key={reason}
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    isUrgent
                      ? "bg-[#f6dada] text-[#7a2828]"
                      : "bg-[#f6e7c6] text-[#6f4b18]"
                  }`}
                >
                  {reason}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
