"use client";

import { getPatient } from "@/lib/mock-data/patients";
import { Badge } from "@/components/ui/Badge";
import { useAppStore } from "@/store/app-store";
import { cn } from "@/lib/utils";

interface TopContextBarProps {
  patientId?: string;
  visitStatus?: string;
}

export function TopContextBar({ patientId, visitStatus }: TopContextBarProps) {
  const patient = patientId ? getPatient(patientId) : null;
  const { getPendingSignOffCount, getPendingCarePlanCount } = useAppStore();
  const pending = patientId
    ? getPendingSignOffCount(patientId) + getPendingCarePlanCount(patientId)
    : 0;

  return (
    <header className="glass-header sticky top-0 z-20 flex h-12 shrink-0 items-center justify-between gap-3 px-4 lg:px-5">
      <div className="min-w-0">
        {patient ? (
          <>
            <h1 className="truncate text-sm font-semibold lg:text-base">
              {patient.name}
              <span className="ml-2 font-normal text-muted">{patient.mrn}</span>
            </h1>
            <p className="truncate text-[11px] text-muted lg:text-xs">
              {patient.primaryConditions[0]}
              {patient.riskFlags[0] && ` · ${patient.riskFlags[0]}`}
            </p>
          </>
        ) : (
          <>
            <h1 className="text-sm font-semibold lg:text-base">Inbox</h1>
            <p className="text-[11px] text-muted">Prioritized for today</p>
          </>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {pending > 0 && patientId && (
          <Badge variant="warning">{pending} pending</Badge>
        )}
        {visitStatus && (
          <Badge variant="success" className={cn(visitStatus === "In Progress" && "animate-pulse")}>
            {visitStatus}
          </Badge>
        )}
      </div>
    </header>
  );
}
