"use client";

import { AppShell } from "@/components/shell/AppShell";
import { PatientSelector } from "@/components/shell/PatientSelector";
import { NeedsAttentionBar } from "@/components/shell/NeedsAttentionBar";
import { CoveringPhysicianBrief } from "@/components/continuity/CoveringPhysicianBrief";
import { StoryRibbon } from "@/components/visit/StoryRibbon";
import { EventDetailDrawer } from "@/components/visit/EventDetailDrawer";
import { HiddenNoteCard } from "@/components/visit/HiddenNoteCard";
import { GuidelineNudgeCard } from "@/components/visit/GuidelineNudgeCard";
import { WhatMattersNowCard } from "@/components/visit/WhatMattersNowCard";
import { QuickActionsBar } from "@/components/actions/QuickActionsBar";
import { CarePlanActionsPanel } from "@/components/actions/CarePlanActionsPanel";
import { FormsSummaryCard } from "@/components/forms/FormsSummaryCard";
import { Card } from "@/components/ui/Card";
import { getPatient } from "@/lib/mock-data/patients";
import { useAppStore } from "@/store/app-store";
import { use, useEffect } from "react";

export default function VisitPage({ params }: { params: Promise<{ id: string }> }) {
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
    <AppShell patientId={id} visitStatus="In visit">
      <div className="mx-auto max-w-5xl space-y-4 p-4 lg:p-5">
        <PatientSelector />
        <NeedsAttentionBar patientId={id} />

        <WhatMattersNowCard patientId={id} />

        <CoveringPhysicianBrief patientId={id} defaultOpen={false} />

        <Card title="Timeline" noPadding>
          <div className="px-4 py-3">
            <StoryRibbon patientId={id} />
          </div>
        </Card>

        <EventDetailDrawer />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <HiddenNoteCard patientId={id} />
          <GuidelineNudgeCard patientId={id} />
        </div>

        <QuickActionsBar patientId={id} compact />

        <CarePlanActionsPanel patientId={id} />

        <FormsSummaryCard patientId={id} />
      </div>
    </AppShell>
  );
}
