"use client";

import { AppShell } from "@/components/shell/AppShell";
import { PatientSelector } from "@/components/shell/PatientSelector";
import { AuditDiffList } from "@/components/audit/AuditDiffList";
import { SignOffChecklist } from "@/components/audit/SignOffChecklist";
import { Card } from "@/components/ui/Card";
import { getPatient } from "@/lib/mock-data/patients";
import { useAppStore } from "@/store/app-store";
import { ReplayModal } from "@/components/audit/ReplayModal";
import { use, useEffect } from "react";

export default function AuditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const patient = getPatient(id);
  const { setSelectedPatient, auditEvents, replayEventId } = useAppStore();

  useEffect(() => {
    setSelectedPatient(id);
  }, [id, setSelectedPatient]);

  if (!patient) {
    return (
      <AppShell>
        <div className="p-8 text-center text-muted">Patient not found</div>
      </AppShell>
    );
  }

  const patientEvents = auditEvents.filter((e) => e.patientId === id);

  return (
    <AppShell patientId={id} showAuditRail={false}>
      <div className="space-y-4 p-5">
        <PatientSelector />

        <div className="rounded-lg border border-border bg-surface p-4">
          <h2 className="text-lg font-semibold">Audit & Sign-off</h2>
          <p className="mt-0.5 text-sm text-muted">
            Full audit history for {patient.name} — {patientEvents.length} events recorded
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <Card title="Sign-off Checklist">
              <SignOffChecklist patientId={id} />
            </Card>
          </div>
          <div className="lg:col-span-2">
            <AuditDiffList patientId={id} />
          </div>
        </div>
      </div>
      {replayEventId && <ReplayModal />}
    </AppShell>
  );
}
