"use client";

import { useState } from "react";
import { getCoveringBrief } from "@/lib/mock-data/care-plan";
import { Badge } from "@/components/ui/Badge";
import { UserCheck, AlertCircle, ChevronDown, ChevronRight } from "lucide-react";

interface CoveringPhysicianBriefProps {
  patientId: string;
  defaultOpen?: boolean;
}

export function CoveringPhysicianBrief({ patientId, defaultOpen = true }: CoveringPhysicianBriefProps) {
  const brief = getCoveringBrief(patientId);
  const [open, setOpen] = useState(defaultOpen);

  if (!brief) return null;

  return (
    <div className="glass-panel rounded-2xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:glass-inset"
      >
        <div className="flex min-w-0 items-center gap-2">
          {open ? <ChevronDown size={16} className="shrink-0 text-muted" /> : <ChevronRight size={16} className="shrink-0 text-muted" />}
          <div className="min-w-0">
            <p className="text-sm font-semibold">Covering brief</p>
            <p className="truncate text-xs text-muted">{brief.visitReason}</p>
          </div>
        </div>
        <Badge variant="warning">Handoff</Badge>
      </button>

      {open && (
        <div className="space-y-3 border-t border-border-subtle px-4 pb-4 pt-3">
          <ul className="space-y-1.5">
            {brief.criticalPoints.map((point, i) => (
              <li key={i} className="flex gap-2 text-sm leading-snug">
                <AlertCircle size={14} className="mt-0.5 shrink-0 text-warning" />
                {point}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 text-[10px] text-muted">
            <span>Last visit: {brief.lastVisitSummary.split(":")[0]}</span>
            <span>{brief.openLoops.length} open loops</span>
          </div>
          <p className="flex items-center gap-1 text-[10px] text-muted">
            <UserCheck size={11} />
            Covering for {brief.coveringFor}
          </p>
        </div>
      )}
    </div>
  );
}
