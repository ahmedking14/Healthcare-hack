"use client";

import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { PatientSelector } from "@/components/shell/PatientSelector";
import { NeedsAttentionBar } from "@/components/shell/NeedsAttentionBar";
import { CoveringPhysicianBrief } from "@/components/continuity/CoveringPhysicianBrief";
import { AgendaPredictorCard } from "@/components/prep/AgendaPredictorCard";
import { PrepPacketPanel } from "@/components/prep/PrepPacketPanel";
import { StaffChecklistPanel } from "@/components/prep/StaffChecklistPanel";
import { PatientCheckInPanel } from "@/components/prep/PatientCheckInPanel";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/store/app-store";
import { getPatient } from "@/lib/mock-data/patients";
import { ArrowRight, Lock } from "lucide-react";
import { use, useEffect } from "react";

export default function PrepPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const patient = getPatient(id);
  const { canCompletePrep, setSelectedPatient } = useAppStore();
  const canProceed = canCompletePrep(id);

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

  return (
    <AppShell patientId={id} visitStatus="Prep">
      <div className="mx-auto max-w-5xl space-y-4 p-4 lg:p-5">
        <PatientSelector />
        <NeedsAttentionBar patientId={id} />
        <CoveringPhysicianBrief patientId={id} defaultOpen={false} />

        <PatientCheckInPanel patientId={id} layout="horizontal" />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <AgendaPredictorCard patientId={id} />
          <PrepPacketPanel patientId={id} />
        </div>

        <StaffChecklistPanel patientId={id} />

        <div className="sticky bottom-2 flex items-center justify-between glass-panel-strong rounded-2xl px-4 py-3">
          <p className="text-xs text-muted">Review sign-offs in trust panel →</p>
          <Link href={`/patient/${id}/visit`}>
            <Button variant="primary" disabled={!canProceed} title={!canProceed ? "Complete sign-offs in trust panel" : undefined}>
              {canProceed ? (
                <>
                  Start visit
                  <ArrowRight size={14} />
                </>
              ) : (
                <>
                  <Lock size={14} />
                  Sign-offs pending
                </>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
