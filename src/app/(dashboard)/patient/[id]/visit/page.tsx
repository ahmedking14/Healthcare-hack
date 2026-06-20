"use client";

import { AppShell } from "@/components/shell/AppShell";
import { PatientSelector } from "@/components/shell/PatientSelector";
import { WorkflowStepper } from "@/components/ui/WorkflowStepper";
import { CoveringPhysicianBrief } from "@/components/continuity/CoveringPhysicianBrief";
import { StoryRibbon } from "@/components/visit/StoryRibbon";
import { EventDetailDrawer } from "@/components/visit/EventDetailDrawer";
import { HiddenNoteCard } from "@/components/visit/HiddenNoteCard";
import { GuidelineNudgeCard } from "@/components/visit/GuidelineNudgeCard";
import { WhatMattersNowCard } from "@/components/visit/WhatMattersNowCard";
import { QuickActionsBar } from "@/components/actions/QuickActionsBar";
import { CarePlanActionsPanel } from "@/components/actions/CarePlanActionsPanel";
import { Region } from "@/components/ui/Region";
import { getPatient } from "@/lib/mock-data/patients";
import { useAppStore } from "@/store/app-store";
import { use, useEffect } from "react";

export default function VisitPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const patient = getPatient(id);
  const { setSelectedPatient, getPendingCarePlanCount } = useAppStore();
  const pendingActions = getPendingCarePlanCount(id);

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
    <AppShell patientId={id} visitStatus="In Progress">
      <div className="space-y-5 p-5">
        <PatientSelector />
        <WorkflowStepper patientId={id} />

        <CoveringPhysicianBrief patientId={id} />

        <Region title="Patient Story — Last 12 Months" subtitle="Continuity timeline — click any event for context">
          <StoryRibbon patientId={id} />
        </Region>

        <EventDetailDrawer />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <WhatMattersNowCard patientId={id} />
          <HiddenNoteCard patientId={id} />
          <GuidelineNudgeCard patientId={id} />
        </div>

        <QuickActionsBar patientId={id} />

        <CarePlanActionsPanel patientId={id} />

        {pendingActions > 0 && (
          <p className="text-center text-xs text-warning">
            {pendingActions} care plan {pendingActions === 1 ? "action needs" : "actions need"} your approval
          </p>
        )}
      </div>
    </AppShell>
  );
}
