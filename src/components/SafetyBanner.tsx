"use client";

import { AlertTriangle, ShieldAlert } from "lucide-react";
import type { SafetyAlert } from "@/lib/tcm/types";

export function SafetyBanner({ alert }: { alert: SafetyAlert }) {
  const isUrgent = alert.severity === "urgent";

  return (
    <div
      role="alert"
      className="border-l-2 px-4 py-3 text-sm"
      style={{
        backgroundColor: isUrgent
          ? "var(--alert-urgent-bg)"
          : "var(--alert-caution-bg)",
        borderColor: isUrgent
          ? "var(--alert-urgent-border)"
          : "var(--alert-caution-border)",
        color: isUrgent
          ? "var(--alert-urgent-text)"
          : "var(--alert-caution-text)",
      }}
    >
      <div className="flex items-start gap-2.5">
        {isUrgent ? (
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
        ) : (
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        )}
        <div className="space-y-1">
          <p className="font-semibold">
            {isUrgent
              ? "Please seek prompt medical care"
              : "Gentle medical check-in note"}
          </p>
          <p className="leading-relaxed opacity-95">{alert.guidance}</p>
          {alert.reasons.length > 0 && (
            <p className="pt-0.5 text-xs font-medium uppercase tracking-wider opacity-85">
              {alert.reasons.join(" · ")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
