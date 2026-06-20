"use client";

import { useState } from "react";
import { useAppStore } from "@/store/app-store";
import { Region } from "@/components/ui/Region";
import { AIBadge, Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Check, X, FlaskConical, ArrowRightLeft, CalendarClock, Pill, ClipboardCheck } from "lucide-react";
import type { CarePlanActionType } from "@/types";
import { cn } from "@/lib/utils";

interface CarePlanActionsPanelProps {
  patientId: string;
}

const typeIcons: Record<CarePlanActionType, typeof FlaskConical> = {
  lab: FlaskConical,
  referral: ArrowRightLeft,
  follow_up: CalendarClock,
  medication: Pill,
  screening: ClipboardCheck,
};

const typeLabels: Record<CarePlanActionType, string> = {
  lab: "Lab",
  referral: "Referral",
  follow_up: "Follow-up",
  medication: "Medication",
  screening: "Screening",
};

export function CarePlanActionsPanel({ patientId }: CarePlanActionsPanelProps) {
  const { carePlanActions, updateCarePlanAction } = useAppStore();
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const items = carePlanActions.filter((a) => a.patientId === patientId);
  const pending = items.filter((a) => a.status === "suggested").length;
  const approved = items.filter((a) => a.status === "approved" || a.status === "executed").length;

  const handleReject = (id: string) => {
    if (rejectReason.trim()) {
      updateCarePlanAction(id, "rejected", rejectReason);
      setRejectId(null);
      setRejectReason("");
    }
  };

  return (
    <Region
      title="Care Plan Actions"
      subtitle="AI-generated follow-up from visit — approve to queue, reject to override"
      action={
        <div className="flex items-center gap-2">
          <AIBadge />
          {pending > 0 ? (
            <Badge variant="warning">{pending} pending</Badge>
          ) : (
            <Badge variant="success">{approved} approved</Badge>
          )}
        </div>
      }
    >
      <div id="care-plan" className="space-y-3">
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted">No care plan actions generated yet</p>
        ) : (
          items.map((item) => {
            const Icon = typeIcons[item.type];
            const isPending = item.status === "suggested";
            const isApproved = item.status === "approved" || item.status === "executed";
            const isRejected = item.status === "rejected";

            return (
              <article
                key={item.id}
                className={cn(
                  "rounded-xl border p-4 transition-colors",
                  isPending && "border-border bg-surface",
                  isApproved && "border-accent/25 bg-accent-subtle/25",
                  isRejected && "border-danger/20 bg-danger-subtle/15 opacity-75"
                )}
              >
                {/* Decision unit: type + label + source grouped (proximity) */}
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                      isApproved ? "bg-accent text-accent-foreground" : "bg-border-subtle text-muted-foreground"
                    )}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>{typeLabels[item.type]}</Badge>
                      {isApproved && <Badge variant="success">Approved</Badge>}
                      {isRejected && <Badge variant="danger">Rejected</Badge>}
                      <span className="text-[10px] text-muted">{Math.round(item.confidence * 100)}% conf.</span>
                    </div>

                    <h3 className="mt-1.5 text-sm font-semibold">{item.label}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">{item.detail}</p>

                    <p className="mt-2 text-[10px] text-muted">
                      Source: {item.source}
                      {item.dueDate && ` · Due ${item.dueDate}`}
                    </p>

                    {isRejected && item.rejectReason && (
                      <p className="mt-2 text-xs italic text-danger">Override: {item.rejectReason}</p>
                    )}
                  </div>
                </div>

                {/* Actions — figure-ground: clear CTA strip */}
                {isPending && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-3">
                    <Button size="sm" variant="primary" onClick={() => updateCarePlanAction(item.id, "approved")}>
                      <Check size={13} />
                      Approve & queue
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setRejectId(item.id)}>
                      <X size={13} />
                      Reject
                    </Button>
                  </div>
                )}

                {rejectId === item.id && (
                  <div className="mt-3 space-y-2 border-t border-border-subtle pt-3">
                    <input
                      type="text"
                      placeholder="Reason for rejection (required)"
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs outline-none focus:border-accent"
                    />
                    <div className="flex gap-2">
                      <Button size="sm" variant="danger" onClick={() => handleReject(item.id)}>
                        Confirm reject
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => { setRejectId(null); setRejectReason(""); }}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </Region>
  );
}
