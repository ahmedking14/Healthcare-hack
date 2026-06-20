"use client";

import { useAppStore } from "@/store/app-store";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, Circle, XCircle } from "lucide-react";
import { useState } from "react";

interface SignOffChecklistProps {
  patientId: string;
}

export function SignOffChecklist({ patientId }: SignOffChecklistProps) {
  const { signOffItems, signOffAction, canCompletePrep } = useAppStore();
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const items = signOffItems.filter((i) => i.patientId === patientId);
  const allComplete = canCompletePrep(patientId);

  const handleReject = (id: string) => {
    if (rejectReason.trim()) {
      signOffAction(id, "rejected", rejectReason);
      setRejectId(null);
      setRejectReason("");
    }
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

      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="rounded-md border border-border-subtle bg-surface p-2">
            <div className="flex items-start gap-2">
              {item.status === "approved" ? (
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-accent" />
              ) : item.status === "rejected" ? (
                <XCircle size={14} className="mt-0.5 shrink-0 text-danger" />
              ) : (
                <Circle size={14} className="mt-0.5 shrink-0 text-muted" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium">{item.label}</p>
                {item.status === "pending" && (
                  <div className="mt-1.5 flex gap-1">
                    <Button size="sm" variant="primary" onClick={() => signOffAction(item.id, "approved")}>
                      Approve
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setRejectId(item.id)}>
                      Reject
                    </Button>
                  </div>
                )}
                {rejectId === item.id && (
                  <div className="mt-2 space-y-1">
                    <input
                      type="text"
                      placeholder="Override reason (required)"
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      className="w-full rounded border border-border bg-background px-2 py-1 text-xs outline-none focus:border-accent"
                    />
                    <div className="flex gap-1">
                      <Button size="sm" variant="danger" onClick={() => handleReject(item.id)}>
                        Confirm reject
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => setRejectId(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
