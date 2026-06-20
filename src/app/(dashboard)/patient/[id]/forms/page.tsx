"use client";

import { use, useEffect } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PatientSelector } from "@/components/shell/PatientSelector";
import { FormsReviewPanel } from "@/components/forms/FormsReviewPanel";
import { getPatient } from "@/lib/mock-data/patients";
import { useAppStore } from "@/store/app-store";

export default function FormsPage({ params }: { params: Promise<{ id: string }> }) {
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
    <AppShell patientId={id} visitStatus="Forms">
      <div className="mx-auto max-w-5xl space-y-4 p-4 lg:p-5">
        <PatientSelector />
        <FormsReviewPanel patientId={id} />
      </div>
    </AppShell>
  );
}
