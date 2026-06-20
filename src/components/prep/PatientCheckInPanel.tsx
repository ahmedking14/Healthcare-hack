"use client";

import { useAppStore } from "@/store/app-store";
import { Region } from "@/components/ui/Region";
import { Badge } from "@/components/ui/Badge";
import { formatDateTime } from "@/lib/utils";
import { MessageSquare, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface PatientCheckInPanelProps {
  patientId: string;
}

export function PatientCheckInPanel({ patientId }: PatientCheckInPanelProps) {
  const { checkInItems, confirmCheckInItem } = useAppStore();
  const items = checkInItems.filter((i) => i.patientId === patientId);
  const confirmed = items.filter((i) => i.status === "confirmed").length;
  const submittedAt = items[0]?.submittedAt;

  if (items.length === 0) {
    return (
      <Region title="Patient Pre-Visit Check-in" subtitle="No responses yet">
        <p className="py-8 text-center text-sm text-muted">
          Patient has not completed the pre-visit questionnaire.
        </p>
      </Region>
    );
  }

  return (
    <Region
      title="Patient Pre-Visit Check-in"
      subtitle={submittedAt ? `Submitted ${formatDateTime(submittedAt)} via patient portal` : "Patient portal responses"}
      action={
        <Badge variant={confirmed === items.length ? "success" : "warning"}>
          {confirmed}/{items.length} reviewed
        </Badge>
      }
      variant="muted"
    >
      {/* Patient voice simulation — distinct visual treatment (figure-ground) */}
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-ai/20 bg-ai-subtle/30 px-3 py-2">
        <MessageSquare size={14} className="text-ai" />
        <p className="text-xs text-muted-foreground">
          Patient-confirmed agenda captured before arrival — feeds prep and visit workflow
        </p>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "rounded-xl border p-4",
              item.status === "confirmed"
                ? "border-accent/20 bg-accent-subtle/15"
                : "border-border bg-surface"
            )}
          >
            <p className="text-xs font-medium text-muted">{item.question}</p>
            <blockquote className="mt-2 border-l-2 border-accent pl-3 text-sm font-medium leading-relaxed">
              &ldquo;{item.patientResponse}&rdquo;
            </blockquote>

            <div className="mt-3 flex items-center justify-between">
              {item.status === "confirmed" ? (
                <span className="flex items-center gap-1 text-xs text-accent">
                  <CheckCircle2 size={13} />
                  Reviewed by clinician
                </span>
              ) : (
                <button
                  onClick={() => confirmCheckInItem(item.id)}
                  className="flex items-center gap-1 rounded-md bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground hover:opacity-90"
                >
                  <Clock size={12} />
                  Mark reviewed
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </Region>
  );
}
