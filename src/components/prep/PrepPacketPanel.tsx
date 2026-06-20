"use client";

import { useAppStore } from "@/store/app-store";
import { getPrepPacket } from "@/lib/mock-data/events";
import { Card } from "@/components/ui/Card";
import { AIBadge, Badge } from "@/components/ui/Badge";
import { AlertTriangle } from "lucide-react";

interface PrepPacketPanelProps {
  patientId: string;
}

export function PrepPacketPanel({ patientId }: PrepPacketPanelProps) {
  const packet = getPrepPacket(patientId);
  if (!packet) return null;

  return (
    <Card title="Pre-Visit Packet" action={<AIBadge />}>
      <div className="space-y-4">
        <Section title="Key Diagnoses">
          <div className="flex flex-wrap gap-1.5">
            {packet.keyDiagnoses.map((d) => (
              <Badge key={d}>{d}</Badge>
            ))}
          </div>
        </Section>

        <Section title="Recent Labs">
          <div className="space-y-1.5">
            {packet.recentLabs.map((lab) => (
              <div
                key={lab.id}
                className="flex items-center justify-between rounded-md bg-border-subtle px-2.5 py-1.5 text-xs"
              >
                <span>{lab.name}</span>
                <span className={lab.abnormal ? "font-semibold text-danger" : "text-muted"}>
                  {lab.value} {lab.unit}
                  {lab.abnormal && " ↑"}
                </span>
              </div>
            ))}
            {packet.recentLabs.length === 0 && (
              <p className="text-xs text-muted">No recent labs on file</p>
            )}
          </div>
        </Section>

        <Section title="Medications">
          <ul className="space-y-0.5">
            {packet.medications.map((m) => (
              <li key={m} className="text-xs">{m}</li>
            ))}
          </ul>
        </Section>

        <Section title="Open Referrals & Specialist Notes">
          <ul className="space-y-1">
            {packet.openReferrals.map((r) => (
              <li key={r} className="text-xs text-warning">↗ {r}</li>
            ))}
            {packet.specialistNotes.map((n) => (
              <li key={n} className="text-xs text-muted">📋 {n}</li>
            ))}
          </ul>
        </Section>

        <Section title="Care Gaps">
          <div className="space-y-1">
            {packet.careGaps.map((g) => (
              <div key={g} className="flex items-center gap-1.5 text-xs text-warning">
                <AlertTriangle size={12} />
                {g}
              </div>
            ))}
          </div>
        </Section>

        <Section title="Suggested Questionnaire">
          <p className="text-xs text-muted">{packet.suggestedQuestionnaire}</p>
        </Section>

        {packet.missingItems.length > 0 && (
          <div className="rounded-md border border-warning/30 bg-warning-subtle p-3">
            <p className="mb-1.5 text-xs font-semibold text-warning">Missing prep items</p>
            <ul className="space-y-0.5">
              {packet.missingItems.map((m) => (
                <li key={m} className="text-xs">· {m}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Card>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted">{title}</h4>
      {children}
    </div>
  );
}
