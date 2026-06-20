"use client";

import { getPatient } from "@/lib/mock-data/patients";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface TopContextBarProps {
  patientId?: string;
  visitStatus?: string;
}

export function TopContextBar({ patientId, visitStatus }: TopContextBarProps) {
  const patient = patientId ? getPatient(patientId) : null;
  const now = new Date().toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between border-b border-border bg-surface/95 px-5 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        {patient ? (
          <>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-semibold">{patient.name}</h1>
                <span className="text-xs text-muted">{patient.mrn}</span>
              </div>
              <p className="text-xs text-muted">
                DOB {patient.dob} · {patient.sex} · {patient.primaryConditions.slice(0, 2).join(", ")}
              </p>
            </div>
            <div className="flex gap-1.5">
              {patient.riskFlags.map((flag) => (
                <Badge key={flag} variant="warning">
                  {flag}
                </Badge>
              ))}
            </div>
          </>
        ) : (
          <div>
            <h1 className="text-base font-semibold">Clinical Inbox</h1>
            <p className="text-xs text-muted">Smart prioritization · 10 messages</p>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        {visitStatus && (
          <Badge variant="success" className={cn(visitStatus === "In Progress" && "animate-pulse")}>
            {visitStatus}
          </Badge>
        )}
        <span className="text-xs text-muted">Last sync {now}</span>
      </div>
    </header>
  );
}
