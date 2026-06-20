"use client";

import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { PatientSelector } from "@/components/shell/PatientSelector";
import { WorkflowStepper } from "@/components/ui/WorkflowStepper";
import { CoveringPhysicianBrief } from "@/components/continuity/CoveringPhysicianBrief";
import { AgendaPredictorCard } from "@/components/prep/AgendaPredictorCard";
import { PrepPacketPanel } from "@/components/prep/PrepPacketPanel";
import { StaffChecklistPanel } from "@/components/prep/StaffChecklistPanel";
import { PatientCheckInPanel } from "@/components/prep/PatientCheckInPanel";
import { QuickActionsBar } from "@/components/actions/QuickActionsBar";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/store/app-store";
import { getPatient } from "@/lib/mock-data/patients";
import { getPrepPacket } from "@/lib/mock-data/events";
import { ArrowRight, Lock } from "lucide-react";
import { use, useEffect } from "react";

export default function PrepPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const patient = getPatient(id);
  const packet = getPrepPacket(id);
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
    <AppShell patientId={id} visitStatus="Pre-Visit Prep">
      <div className="space-y-5 p-5">
        <PatientSelector />
        <WorkflowStepper patientId={id} />

        <CoveringPhysicianBrief patientId={id} />

        <QuickActionsBar patientId={id} compact />

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
          <div className="space-y-5 xl:col-span-3">
            <AgendaPredictorCard patientId={id} />
            <StaffChecklistPanel patientId={id} />
          </div>
          <div className="space-y-5 xl:col-span-2">
            <PrepPacketPanel patientId={id} />
            <PatientCheckInPanel patientId={id} />
          </div>
        </div>

        <div className="sticky bottom-0 flex items-center justify-between rounded-xl border border-border bg-surface/95 px-5 py-3 backdrop-blur-sm">
          <p className="text-xs text-muted">
            {packet?.careGaps.length ?? 0} care gaps · {packet?.missingItems.length ?? 0} missing items
          </p>
          <Link href={`/patient/${id}/visit`}>
            <Button variant="primary" disabled={!canProceed} title={!canProceed ? "Complete sign-offs in trust panel" : undefined}>
              {canProceed ? (
                <>
                  Enter visit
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
