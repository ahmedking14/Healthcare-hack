"use client";

import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { PatientSelector } from "@/components/shell/PatientSelector";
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
    <AppShell patientId={id} visitStatus="Check-in">
      <div className="mx-auto max-w-5xl space-y-4 p-4 lg:p-5">
        <PatientSelector />
        <CoveringPhysicianBrief patientId={id} defaultOpen={false} />
        <PatientCheckInPanel patientId={id} layout="horizontal" />
        <div className="flex justify-end">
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
