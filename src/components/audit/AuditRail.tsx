"use client";

import { useAppStore } from "@/store/app-store";
import { formatDateTime } from "@/lib/utils";
import { Badge, AIBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SignOffChecklist } from "@/components/audit/SignOffChecklist";
import { ReplayModal } from "@/components/audit/ReplayModal";
import { RotateCcw, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface AuditRailProps {
  patientId?: string;
}

export function AuditRail({ patientId }: AuditRailProps) {
  const { auditEvents, setReplayEvent, replayEventId } = useAppStore();
  const [expanded, setExpanded] = useState(true);

  const events = patientId
    ? auditEvents.filter((e) => e.patientId === patientId)
    : auditEvents;

  const eventTypeLabel: Record<string, string> = {
    priority_assigned: "Priority",
    inbox_action: "Inbox",
    agenda_suggested: "Agenda",
    agenda_decision: "Decision",
    prep_task_completed: "Prep Task",
    auto_filled: "Auto-fill",
    hidden_note_surfaced: "Hidden Note",
    guideline_nudge: "Guideline",
    sign_off: "Sign-off",
    manual_edit: "Edit",
    care_plan_decision: "Care Plan",
    mock_action_executed: "Action",
    checkin_received: "Check-in",
  };

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold">Trust Panel</h2>
            <p className="text-xs text-muted">Audit trail & sign-off</p>
          </div>
          <AIBadge />
        </div>
      </div>

      {patientId && (
        <div className="border-b border-border px-4 py-3">
          <SignOffChecklist patientId={patientId} />
        </div>
      )}

      <div className="flex items-center justify-between px-4 py-2">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          Audit log ({events.length})
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {expanded && (
        <div className="flex-1 space-y-2 overflow-y-auto px-3 pb-4">
          {events.length === 0 ? (
            <p className="px-1 py-4 text-center text-xs text-muted">No audit events yet</p>
          ) : (
            events.map((event) => (
              <div
                key={event.id}
                className="rounded-md border border-border bg-surface p-3"
              >
                <div className="mb-1.5 flex items-start justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="default">{eventTypeLabel[event.eventType] ?? event.eventType}</Badge>
                    {event.actorType === "ai" && <AIBadge />}
                    {event.signOffRequired && event.signOffStatus === "pending" && (
                      <Badge variant="warning">Needs review</Badge>
                    )}
                    {event.signOffStatus === "approved" && (
                      <Badge variant="success">Approved</Badge>
                    )}
                    {event.signOffStatus === "rejected" && (
                      <Badge variant="danger">Rejected</Badge>
                    )}
                  </div>
                  <button
                    onClick={() => setReplayEvent(event.id)}
                    className="shrink-0 text-muted hover:text-accent"
                    title="Replay"
                  >
                    <RotateCcw size={12} />
                  </button>
                </div>

                <p className="text-xs leading-relaxed text-foreground">{event.explanation}</p>

                {(event.beforeValue || event.afterValue) && (
                  <div className="mt-2 space-y-1 rounded bg-border-subtle p-2 font-mono text-[10px]">
                    {event.beforeValue && (
                      <div className="text-danger line-through">{event.beforeValue}</div>
                    )}
                    {event.afterValue && (
                      <div className="text-accent">{event.afterValue}</div>
                    )}
                  </div>
                )}

                {event.overrideReason && (
                  <p className="mt-1.5 text-[10px] italic text-muted">
                    Override: {event.overrideReason}
                  </p>
                )}

                <div className="mt-2 flex items-center justify-between text-[10px] text-muted">
                  <span>{event.actorId}</span>
                  <span>{formatDateTime(event.timestamp)}</span>
                </div>

                {event.confidence && (
                  <div className="mt-1.5">
                    <div className="flex items-center justify-between text-[10px] text-muted">
                      <span>Confidence</span>
                      <span>{Math.round(event.confidence * 100)}%</span>
                    </div>
                    <div className="mt-0.5 h-1 rounded-full bg-border-subtle">
                      <div
                        className="h-1 rounded-full bg-ai"
                        style={{ width: `${event.confidence * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {replayEventId && <ReplayModal />}
    </div>
  );
}
