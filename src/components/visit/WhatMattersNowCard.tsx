"use client";

import { getPatient } from "@/lib/mock-data/patients";
import { getUnresolvedLoops } from "@/lib/mock-data/events";
import { useAppStore } from "@/store/app-store";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AlertTriangle, CircleDot } from "lucide-react";

interface WhatMattersNowCardProps {
  patientId: string;
}

export function WhatMattersNowCard({ patientId }: WhatMattersNowCardProps) {
  const patient = getPatient(patientId);
  const loops = getUnresolvedLoops(patientId);
  const { agendaItems } = useAppStore();

  const acceptedAgenda = agendaItems
    .filter((a) => a.patientId === patientId && a.status !== "rejected")
    .slice(0, 3);

  return (
    <Card title="What Matters Now">
      <div className="space-y-3">
        {patient && (
          <div>
            <p className="text-xs text-muted">Primary focus</p>
            <p className="text-sm font-semibold">{patient.riskFlags[0] ?? "Routine visit"}</p>
          </div>
        )}

        {acceptedAgenda.length > 0 && (
          <div>
            <p className="mb-1 text-xs font-medium text-muted">Visit agenda</p>
            <ul className="space-y-0.5">
              {acceptedAgenda.map((a) => (
                <li key={a.id} className="flex items-center gap-1.5 text-xs">
                  <CircleDot size={10} className="text-accent" />
                  {a.editedLabel ?? a.label}
                </li>
              ))}
            </ul>
          </div>
        )}

        {loops.length > 0 && (
          <div>
            <p className="mb-1.5 text-xs font-medium text-muted">Unresolved loops</p>
            <div className="space-y-1">
              {loops.map((loop) => (
                <div
                  key={loop.id}
                  className="flex items-start gap-1.5 rounded bg-warning-subtle/50 px-2 py-1.5 text-xs"
                >
                  <AlertTriangle size={11} className="mt-0.5 shrink-0 text-warning" />
                  <span>{loop.description}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
