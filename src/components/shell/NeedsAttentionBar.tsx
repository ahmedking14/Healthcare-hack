"use client";

import { useAppStore } from "@/store/app-store";
import { cn } from "@/lib/utils";
import { AlertCircle, ClipboardCheck, ListTodo } from "lucide-react";

interface NeedsAttentionBarProps {
  patientId?: string;
}

/** Proactive summary — what's due without hunting across tabs */
export function NeedsAttentionBar({ patientId }: NeedsAttentionBarProps) {
  const {
    inboxItems,
    getPendingSignOffCount,
    getPendingCarePlanCount,
    checklistItems,
    selectedPatientId,
  } = useAppStore();

  const pid = patientId ?? selectedPatientId;
  const urgentInbox = inboxItems.filter((i) => i.predictedPriority === "Urgent" && i.status === "new").length;
  const signOffs = pid ? getPendingSignOffCount(pid) : getPendingSignOffCount();
  const careActions = pid ? getPendingCarePlanCount(pid) : 0;
  const prepTasks = pid
    ? checklistItems.filter((c) => c.patientId === pid && !c.completed).length
    : 0;

  const items = [
    urgentInbox > 0 && { icon: AlertCircle, label: `${urgentInbox} urgent inbox`, tone: "text-danger" },
    signOffs > 0 && { icon: ClipboardCheck, label: `${signOffs} sign-off${signOffs > 1 ? "s" : ""}`, tone: "text-warning" },
    careActions > 0 && { icon: ListTodo, label: `${careActions} care action${careActions > 1 ? "s" : ""}`, tone: "text-warning" },
    prepTasks > 0 && { icon: ClipboardCheck, label: `${prepTasks} prep task${prepTasks > 1 ? "s" : ""}`, tone: "text-muted-foreground" },
  ].filter(Boolean) as { icon: typeof AlertCircle; label: string; tone: string }[];

  if (items.length === 0) return null;

  return (
    <div className="glass-inset flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl px-4 py-2.5 text-xs">
      <span className="font-medium text-foreground">Needs attention</span>
      {items.map(({ icon: Icon, label, tone }) => (
        <span key={label} className={cn("flex items-center gap-1", tone)}>
          <Icon size={12} />
          {label}
        </span>
      ))}
    </div>
  );
}
