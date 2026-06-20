"use client";

import { useAppStore } from "@/store/app-store";
import { formatDateTime } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { AIBadge, Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RotateCcw } from "lucide-react";

interface AuditDiffListProps {
  patientId: string;
}

export function AuditDiffList({ patientId }: AuditDiffListProps) {
  const { auditEvents, setReplayEvent } = useAppStore();
  const events = auditEvents.filter((e) => e.patientId === patientId);

  const eventTypeLabel: Record<string, string> = {
    priority_assigned: "Priority Assigned",
    inbox_action: "Inbox Action",
    agenda_suggested: "Agenda Suggested",
    agenda_decision: "Agenda Decision",
    prep_task_completed: "Prep Task",
    auto_filled: "Auto-filled",
    hidden_note_surfaced: "Hidden Note Surfaced",
    guideline_nudge: "Guideline Nudge",
    sign_off: "Sign-off",
    manual_edit: "Manual Edit",
    care_plan_decision: "Care Plan Decision",
    mock_action_executed: "Quick Action",
    checkin_received: "Check-in Review",
  };

  return (
    <Card title="Audit Diff Log">
      <div className="space-y-3">
        {events.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted">No audit events for this patient</p>
        ) : (
          events.map((event) => (
            <div
              key={event.id}
              className="rounded-md border border-border p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge>{eventTypeLabel[event.eventType] ?? event.eventType}</Badge>
                  {event.actorType === "ai" && <AIBadge />}
                  {event.signOffStatus === "rejected" && <Badge variant="danger">Rejected</Badge>}
                  {event.signOffStatus === "approved" && event.signOffRequired && (
                    <Badge variant="success">Signed off</Badge>
                  )}
                </div>
                <Button size="sm" variant="ghost" onClick={() => setReplayEvent(event.id)}>
                  <RotateCcw size={12} />
                  Replay
                </Button>
              </div>

              <p className="mt-2 text-sm">{event.explanation}</p>

              {(event.beforeValue || event.afterValue) && (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded border border-danger/20 bg-danger-subtle/30 p-2">
                    <p className="mb-1 text-[10px] font-semibold uppercase text-danger">Before</p>
                    <p className="font-mono text-xs">{event.beforeValue ?? "—"}</p>
                  </div>
                  <div className="rounded border border-accent/20 bg-accent-subtle/30 p-2">
                    <p className="mb-1 text-[10px] font-semibold uppercase text-accent">After</p>
                    <p className="font-mono text-xs">{event.afterValue ?? "—"}</p>
                  </div>
                </div>
              )}

              {event.sourceInputs && (
                <div className="mt-2">
                  <p className="text-[10px] font-medium uppercase text-muted">Source inputs</p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {event.sourceInputs.map((s) => (
                      <span key={s} className="rounded bg-border-subtle px-1.5 py-0.5 text-[10px]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-2 flex items-center justify-between text-[10px] text-muted">
                <span>{event.actorId} ({event.actorType})</span>
                <span>{formatDateTime(event.timestamp)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
