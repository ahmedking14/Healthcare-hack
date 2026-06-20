"use client";

import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { PatientSelector } from "@/components/shell/PatientSelector";
import { WorkflowStepper } from "@/components/ui/WorkflowStepper";
import { CoveringPhysicianBrief } from "@/components/continuity/CoveringPhysicianBrief";
import { PatientCheckInPanel } from "@/components/prep/PatientCheckInPanel";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/store/app-store";
import { getPatient } from "@/lib/mock-data/patients";
import { ArrowRight } from "lucide-react";
import { use, useEffect } from "react";

export default function CheckInPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const patient = getPatient(id);
  const { setSelectedPatient } = useAppStore();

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
    <AppShell patientId={id} visitStatus="Pre-Visit Check-in">
      <div className="mx-auto max-w-3xl space-y-5 p-5">
        <PatientSelector />
        <WorkflowStepper patientId={id} />

        <CoveringPhysicianBrief patientId={id} />

        <PatientCheckInPanel patientId={id} />

        <div className="flex justify-end pt-2">
          <Link href={`/patient/${id}/prep`}>
            <Button variant="primary">
              Continue to prep
              <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
