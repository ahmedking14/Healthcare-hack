"use client";

import { getGuidelineNudge } from "@/lib/mock-data/events";
import { Card } from "@/components/ui/Card";
import { AIBadge } from "@/components/ui/Badge";
import { BookOpen, Info } from "lucide-react";

interface GuidelineNudgeCardProps {
  patientId: string;
}

export function GuidelineNudgeCard({ patientId }: GuidelineNudgeCardProps) {
  const nudge = getGuidelineNudge(patientId);
  if (!nudge) return null;

  return (
    <Card
      title="Guideline Support"
      action={<AIBadge />}
    >
      <div className="rounded-md border border-border bg-border-subtle/50 p-3">
        <div className="mb-2 flex items-start gap-2">
          <BookOpen size={14} className="mt-0.5 shrink-0 text-accent" />
          <div>
            <p className="text-sm font-medium">{nudge.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{nudge.body}</p>
          </div>
        </div>

        <div className="mt-2 flex items-center gap-1.5 rounded bg-surface px-2 py-1.5">
          <Info size={11} className="text-muted" />
          <p className="text-[10px] text-muted">
            <span className="font-medium">{nudge.source}</span> — {nudge.citation}
          </p>
        </div>

        <p className="mt-2 text-[10px] italic text-muted">
          Informational support only — not autonomous clinical decision-making.
        </p>
      </div>
    </Card>
  );
}
