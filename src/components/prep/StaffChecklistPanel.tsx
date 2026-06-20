"use client";

import { useAppStore } from "@/store/app-store";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, Circle } from "lucide-react";
import { formatDateTime } from "@/lib/utils";

interface StaffChecklistPanelProps {
  patientId: string;
}

export function StaffChecklistPanel({ patientId }: StaffChecklistPanelProps) {
  const { checklistItems, toggleChecklistItem, role } = useAppStore();
  const items = checklistItems.filter((c) => c.patientId === patientId);
  const completed = items.filter((i) => i.completed).length;
  const canEdit = role === "support" || role === "clinician" || role === "lead";

  return (
    <Card
      title="Support Staff Checklist"
      action={
        <Badge variant={completed === items.length ? "success" : "warning"}>
          {completed}/{items.length} done
        </Badge>
      }
    >
      <div className="mb-3 h-1.5 rounded-full bg-border-subtle">
        <div
          className="h-1.5 rounded-full bg-accent transition-all"
          style={{ width: `${items.length ? (completed / items.length) * 100 : 0}%` }}
        />
      </div>

      <div className="space-y-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => canEdit && toggleChecklistItem(item.id)}
            disabled={!canEdit}
            className="flex w-full items-start gap-2.5 rounded-md border border-border-subtle p-2.5 text-left transition-colors hover:bg-border-subtle disabled:cursor-default"
          >
            {item.completed ? (
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" />
            ) : (
              <Circle size={16} className="mt-0.5 shrink-0 text-muted" />
            )}
            <div>
              <p className={`text-sm ${item.completed ? "text-muted line-through" : "font-medium"}`}>
                {item.label}
              </p>
              {item.completed && item.completedBy && (
                <p className="mt-0.5 text-[10px] text-muted">
                  {item.completedBy} · {formatDateTime(item.completedAt!)}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
}
