"use client";

import { useAppStore } from "@/store/app-store";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, Circle, XCircle, ChevronRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { SignOffItem } from "@/types";

interface SignOffChecklistProps {
  patientId: string;
}

const categoryLabels: Record<SignOffItem["category"], string> = {
  agenda: "Agenda",
  auto_fill: "Auto-fill",
  guideline: "Guideline",
  follow_up: "Follow-up",
};

export function SignOffChecklist({ patientId }: SignOffChecklistProps) {
  const { signOffItems, signOffAction, canCompletePrep } = useAppStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const items = signOffItems.filter((i) => i.patientId === patientId);
  const allComplete = canCompletePrep(patientId);

  const handleReject = (id: string) => {
    if (rejectReason.trim()) {
      signOffAction(id, "rejected", rejectReason);
      setRejectId(null);
      setRejectReason("");
      setSelectedId(null);
    }
  };

  const handleApprove = (id: string) => {
    signOffAction(id, "approved");
    setSelectedId(null);
    setRejectId(null);
  };

  const toggleItem = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
    setRejectId(null);
    setRejectReason("");
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">Sign-off Checklist</h3>
        {allComplete ? (
          <Badge variant="success">Complete</Badge>
        ) : (
          <Badge variant="warning">{items.filter((i) => i.status === "pending").length} pending</Badge>
        )}
      </div>

      <div className="space-y-1.5">
        {items.map((item) => {
          const isSelected = selectedId === item.id;
          const isRejecting = rejectId === item.id;

          return (
            <div key={item.id} className="glass-inset overflow-hidden rounded-xl">
              {/* Clickable row — proximity: status + label + affordance */}
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className={cn(
                  "flex w-full items-center gap-2 p-2.5 text-left transition-colors hover:bg-border-subtle/50",
                  isSelected && "bg-accent-subtle/30"
                )}
              >
                {item.status === "approved" ? (
                  <CheckCircle2 size={14} className="shrink-0 text-accent" />
                ) : item.status === "rejected" ? (
                  <XCircle size={14} className="shrink-0 text-danger" />
                ) : (
                  <Circle size={14} className="shrink-0 text-muted" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium">{item.label}</p>
                  <p className="text-[10px] text-muted">{categoryLabels[item.category]}</p>
                </div>
                {item.status === "pending" && !isSelected && (
                  <span className="text-[10px] text-accent">Review</span>
                )}
                <ChevronRight
                  size={14}
                  className={cn("shrink-0 text-muted transition-transform", isSelected && "rotate-90 text-accent")}
                />
              </button>

              {/* Expanded overview — common region for detail + actions */}
              {isSelected && (
                <div className="border-t border-border-subtle px-3 pb-3 pt-2">
                  <p className="text-xs leading-relaxed text-foreground">{item.overview}</p>

                  <div className="mt-3 space-y-2">
                    <div>
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-muted">Source inputs</p>
                      <div className="flex flex-wrap gap-1">
                        {item.sourceInputs.map((s) => (
                          <span key={s} className="rounded bg-border-subtle px-1.5 py-0.5 text-[10px]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-md border border-ai/20 bg-ai-subtle/40 p-2.5">
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-ai">AI output preview</p>
                      <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-foreground">
                        {item.aiSummary}
                      </pre>
                    </div>
                  </div>

                  {item.status === "pending" && !isRejecting && (
                    <div className="mt-3 flex gap-2 border-t border-border-subtle pt-3">
                      <Button size="sm" variant="primary" onClick={() => handleApprove(item.id)}>
                        Approve
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => setRejectId(item.id)}>
                        Reject
                      </Button>
                    </div>
                  )}

                  {isRejecting && (
                    <div className="mt-3 space-y-2 border-t border-border-subtle pt-3">
                      <input
                        type="text"
                        placeholder="Override reason (required)"
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        className="w-full rounded border border-border bg-background px-2 py-1.5 text-xs outline-none focus:border-accent"
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <Button size="sm" variant="danger" onClick={() => handleReject(item.id)}>
                          Confirm reject
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => setRejectId(null)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}

                  {item.status === "approved" && (
                    <p className="mt-3 border-t border-border-subtle pt-2 text-xs text-accent">Approved</p>
                  )}
                  {item.status === "rejected" && (
                    <p className="mt-3 border-t border-border-subtle pt-2 text-xs text-danger">Rejected</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
