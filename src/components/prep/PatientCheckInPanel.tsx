"use client";

import { useAppStore } from "@/store/app-store";
import { Region } from "@/components/ui/Region";
import { Badge } from "@/components/ui/Badge";
import { formatDateTime } from "@/lib/utils";
import { MessageSquare, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface PatientCheckInPanelProps {
  patientId: string;
  layout?: "horizontal" | "vertical";
}

export function PatientCheckInPanel({ patientId, layout = "horizontal" }: PatientCheckInPanelProps) {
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
      <div className="mb-4 flex items-center gap-2 glass-inset rounded-xl border-accent/15 px-3 py-2">
        <MessageSquare size={14} className="shrink-0 text-ai" />
        <p className="text-xs text-muted-foreground">
          Patient-confirmed agenda captured before arrival — feeds prep and visit workflow
        </p>
      </div>

      <div
        className={cn(
          layout === "horizontal"
            ? "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            : "space-y-3"
        )}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "glass-inset flex flex-col rounded-2xl p-3.5",
              item.status === "confirmed" && "ring-1 ring-accent/20"
            )}
          >
            <p className="text-xs font-medium leading-snug text-muted">{item.question}</p>
            <blockquote className="mt-2 flex-1 border-l-2 border-accent pl-2.5 text-sm font-medium leading-snug">
              &ldquo;{item.patientResponse}&rdquo;
            </blockquote>

            <div className="mt-3 pt-2 border-t border-border-subtle">
              {item.status === "confirmed" ? (
                <span className="flex items-center gap-1 text-xs text-accent">
                  <CheckCircle2 size={13} />
                  Reviewed
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => confirmCheckInItem(item.id)}
                  className="flex items-center gap-1 rounded-md bg-accent px-2 py-1 text-xs font-medium text-accent-foreground hover:opacity-90"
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
