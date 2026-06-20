"use client";

import { useState } from "react";
import { useAppStore } from "@/store/app-store";
import { Card } from "@/components/ui/Card";
import { AIBadge, Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Check, X, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";

interface AgendaPredictorCardProps {
  patientId: string;
}

export function AgendaPredictorCard({ patientId }: AgendaPredictorCardProps) {
  const { agendaItems, updateAgendaItem, role } = useAppStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  const items = agendaItems.filter((a) => a.patientId === patientId);
  const isClinician = role === "clinician" || role === "lead";

  const handleEdit = (id: string) => {
    if (editText.trim()) {
      updateAgendaItem(id, "edit", editText);
      setEditingId(null);
      setEditText("");
    }
  };

  return (
    <Card title="Predicted Visit Agenda" action={<AIBadge />}>
      <p className="mb-3 text-xs text-muted">
        Confidence-ranked agenda items inferred from messages, labs, and chart history.
      </p>

      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "rounded-md border p-3",
              item.status === "accepted" && "border-accent/30 bg-accent-subtle/30",
              item.status === "rejected" && "border-danger/20 bg-danger-subtle/20 opacity-60",
              item.status === "edited" && "border-ai/30 bg-ai-subtle/30",
              item.status === "suggested" && "border-border"
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-muted">
                    {Math.round(item.confidence * 100)}% conf.
                  </span>
                  {item.status !== "suggested" && (
                    <Badge variant={item.status === "rejected" ? "danger" : "success"}>
                      {item.status}
                    </Badge>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium">
                  {item.editedLabel ?? item.label}
                </p>
                <p className="mt-0.5 text-xs text-muted">Source: {item.source}</p>
              </div>

              {isClinician && item.status === "suggested" && editingId !== item.id && (
                <div className="flex shrink-0 gap-1">
                  <button
                    onClick={() => updateAgendaItem(item.id, "accept")}
                    className="rounded p-1 text-accent hover:bg-accent-subtle"
                    title="Accept"
                  >
                    <Check size={14} />
                  </button>
                  <button
                    onClick={() => {
                      setEditingId(item.id);
                      setEditText(item.label);
                    }}
                    className="rounded p-1 text-muted hover:bg-border-subtle"
                    title="Edit"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() =>
                      updateAgendaItem(item.id, "reject", undefined, "Not relevant to today's visit")
                    }
                    className="rounded p-1 text-danger hover:bg-danger-subtle"
                    title="Reject"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>

            {editingId === item.id && (
              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="flex-1 rounded border border-border bg-background px-2 py-1 text-xs outline-none focus:border-accent"
                />
                <Button size="sm" variant="primary" onClick={() => handleEdit(item.id)}>
                  Save
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>
                  Cancel
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
