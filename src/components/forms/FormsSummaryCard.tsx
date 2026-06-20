"use client";

import Link from "next/link";
import { useAppStore } from "@/store/app-store";
import { Region } from "@/components/ui/Region";
import { Badge } from "@/components/ui/Badge";
import { FileText, ShieldCheck, AlertTriangle, ArrowRight } from "lucide-react";

interface FormsSummaryCardProps {
  patientId: string;
}

const statusVariant = {
  pending_review: "warning",
  approved: "success",
  rejected: "danger",
  submitted: "ai",
} as const;

const statusLabel = {
  pending_review: "Pending review",
  approved: "Approved",
  rejected: "Rejected",
  submitted: "Submitted",
} as const;

export function FormsSummaryCard({ patientId }: FormsSummaryCardProps) {
  const { filledForms } = useAppStore();
  const forms = filledForms.filter((f) => f.patientId === patientId);
  if (forms.length === 0) return null;

  const pending = forms.filter((f) => f.status === "pending_review").length;

  return (
    <Region
      title="Automated Forms"
      subtitle="AI drafted these official forms from the chart — review & approve before submitting"
      action={pending > 0 ? <Badge variant="ai">{pending} pending review</Badge> : <Badge variant="success">All reviewed</Badge>}
    >
      <div className="space-y-2">
        {forms.map((f) => (
          <Link
            key={f.id}
            href={`/patient/${patientId}/forms`}
            className="flex items-center gap-3 rounded-2xl border border-border-subtle p-3 transition-colors hover:bg-surface-elevated"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent">
              <FileText size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-md bg-border-subtle px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  {f.formCode}
                </span>
                <Badge variant={statusVariant[f.status]}>{statusLabel[f.status]}</Badge>
              </div>
              <h3 className="mt-1 truncate text-sm font-semibold">{f.title}</h3>
              <div className="mt-0.5 flex items-center gap-2 text-[10px]">
                <span className="flex items-center gap-1 text-accent">
                  <ShieldCheck size={11} /> {f.verifiedCount} verified
                </span>
                {f.unverifiedCount > 0 && (
                  <span className="flex items-center gap-1 text-warning">
                    <AlertTriangle size={11} /> {f.unverifiedCount} unverified
                  </span>
                )}
              </div>
            </div>
            <ArrowRight size={16} className="shrink-0 text-muted" />
          </Link>
        ))}
      </div>
    </Region>
  );
}
