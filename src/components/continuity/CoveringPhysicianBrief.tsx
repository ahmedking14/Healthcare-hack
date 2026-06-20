"use client";

import { getCoveringBrief } from "@/lib/mock-data/care-plan";
import { Region } from "@/components/ui/Region";
import { Badge } from "@/components/ui/Badge";
import { UserCheck, AlertCircle } from "lucide-react";

interface CoveringPhysicianBriefProps {
  patientId: string;
}

export function CoveringPhysicianBrief({ patientId }: CoveringPhysicianBriefProps) {
  const brief = getCoveringBrief(patientId);
  if (!brief) return null;

  return (
    <Region
      title="Covering Physician Brief"
      subtitle={`Covering for ${brief.coveringFor} · read in 30 seconds`}
      variant="highlight"
      action={<Badge variant="warning">Handoff</Badge>}
    >
      <div className="space-y-4">
        {/* Visit reason — figure-ground: dominant element */}
        <div className="rounded-lg bg-surface px-4 py-3 ring-1 ring-accent/15">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-accent">Today&apos;s visit</p>
          <p className="mt-1 text-base font-semibold leading-snug">{brief.visitReason}</p>
        </div>

        {/* Critical points — proximity: grouped urgent facts */}
        <div>
          <div className="mb-2 flex items-center gap-1.5">
            <AlertCircle size={14} className="text-warning" />
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Critical context</p>
          </div>
          <ul className="space-y-2">
            {brief.criticalPoints.map((point, i) => (
              <li
                key={i}
                className="flex gap-2.5 rounded-lg border border-border-subtle bg-surface px-3 py-2.5 text-sm leading-snug"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-warning-subtle text-[10px] font-bold text-warning">
                  {i + 1}
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Secondary context — similarity: muted treatment for supporting info */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-background/60 px-3 py-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">Last visit</p>
            <p className="mt-1 text-xs leading-relaxed">{brief.lastVisitSummary}</p>
          </div>
          <div className="rounded-lg bg-background/60 px-3 py-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">Open loops</p>
            <ul className="mt-1 space-y-0.5">
              {brief.openLoops.map((loop) => (
                <li key={loop} className="text-xs text-warning">· {loop}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] text-muted">
          <UserCheck size={12} />
          Continuity preserved — full chart available in story ribbon below
        </div>
      </div>
    </Region>
  );
}
