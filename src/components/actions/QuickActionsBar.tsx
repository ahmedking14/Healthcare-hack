"use client";

import { useState } from "react";
import { useAppStore } from "@/store/app-store";
import { Region } from "@/components/ui/Region";
import { Button } from "@/components/ui/Button";
import { quickActionsByPatient } from "@/lib/mock-data/care-plan";
import { FlaskConical, ArrowRightLeft, CalendarClock, CheckCircle2 } from "lucide-react";
import type { MockActionType } from "@/types";
import { cn } from "@/lib/utils";

interface QuickActionsBarProps {
  patientId: string;
  compact?: boolean;
}

const iconMap = {
  lab: FlaskConical,
  referral: ArrowRightLeft,
  follow_up: CalendarClock,
};

export function QuickActionsBar({ patientId, compact }: QuickActionsBarProps) {
  const { executeMockAction, executedMockActions } = useAppStore();
  const [flash, setFlash] = useState<string | null>(null);

  const actions = quickActionsByPatient[patientId] ?? quickActionsByPatient["pat-001"];

  const handleExecute = (action: (typeof actions)[0]) => {
    executeMockAction(patientId, action.type, action.executeLabel);
    setFlash(action.type);
    setTimeout(() => setFlash(null), 2000);
  };

  const isExecuted = (type: MockActionType, executeLabel: string) =>
    executedMockActions.includes(`${patientId}-${type}-${executeLabel}`);

  if (compact) {
    return (
      <div className="glass-panel flex flex-wrap gap-2 rounded-2xl p-2">
        {actions.map((action) => {
          const done = isExecuted(action.type, action.executeLabel);
          const Icon = iconMap[action.type];
          return (
            <Button
              key={action.type}
              size="sm"
              variant={done ? "primary" : "secondary"}
              disabled={done}
              onClick={() => handleExecute(action)}
              className={cn(flash === action.type && "ring-2 ring-accent ring-offset-1")}
            >
              {done ? <CheckCircle2 size={13} /> : <Icon size={13} />}
              {done ? "Done" : action.label}
            </Button>
          );
        })}
      </div>
    );
  }

  return (
    <Region
      title="Quick Actions"
      subtitle="Convert decisions into tasks — one click each"
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {actions.map((action) => {
          const done = isExecuted(action.type, action.executeLabel);
          const Icon = iconMap[action.type];
          return (
            <button
              key={action.type}
              onClick={() => !done && handleExecute(action)}
              disabled={done}
              className={cn(
                "group flex flex-col items-start rounded-2xl p-4 text-left transition-all",
                done
                  ? "glass-inset ring-1 ring-accent/30 cursor-default"
                  : "glass-panel hover:ring-1 hover:ring-accent/25 hover:shadow-lg",
                flash === action.type && "ring-2 ring-accent"
              )}
            >
              <div
                className={cn(
                  "mb-3 flex h-9 w-9 items-center justify-center rounded-lg",
                  done ? "bg-accent text-accent-foreground" : "bg-border-subtle text-foreground group-hover:bg-accent-subtle group-hover:text-accent"
                )}
              >
                {done ? <CheckCircle2 size={18} /> : <Icon size={18} />}
              </div>
              <p className="text-sm font-semibold">{done ? action.executeLabel : action.label}</p>
              <p className="mt-1 text-xs text-muted leading-relaxed">{action.description}</p>
            </button>
          );
        })}
      </div>
    </Region>
  );
}
