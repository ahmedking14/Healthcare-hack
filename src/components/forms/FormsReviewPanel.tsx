"use client";

import { useState } from "react";
import { useAppStore } from "@/store/app-store";
import { Region } from "@/components/ui/Region";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getFormDefinition } from "@/lib/forms/mappings";
import type { FormFieldMapping } from "@/lib/forms/types";
import type { FilledForm } from "@/types";
import { cn } from "@/lib/utils";
import {
  Check,
  X,
  FileText,
  ShieldCheck,
  AlertTriangle,
  ExternalLink,
  Download,
  Send,
  RotateCcw,
  ChevronRight,
} from "lucide-react";

interface FormsReviewPanelProps {
  patientId: string;
}

function StatusBadge({ status }: { status: FilledForm["status"] }) {
  switch (status) {
    case "approved":
      return <Badge variant="success">Approved</Badge>;
    case "rejected":
      return <Badge variant="danger">Rejected</Badge>;
    case "submitted":
      return <Badge variant="ai">Submitted</Badge>;
    default:
      return <Badge variant="warning">Pending review</Badge>;
  }
}

function FieldRow({ field }: { field: FormFieldMapping }) {
  const empty = field.kind === "text" && !field.value;
  return (
    <div
      className={cn(
        "rounded-xl border p-3 transition-colors",
        field.verified ? "border-border-subtle bg-surface/40" : "border-warning/30 bg-warning-subtle/40"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-foreground">{field.label}</span>
            {field.verified ? (
              <Badge variant="success" className="text-[10px]">
                <ShieldCheck size={10} /> verified
              </Badge>
            ) : (
              <Badge variant="warning" className="text-[10px]">
                <AlertTriangle size={10} /> unverified
              </Badge>
            )}
          </div>
          <p className={cn("mt-1 break-words font-mono text-xs", empty ? "italic text-muted" : "text-foreground")}>
            {empty ? "— left blank for clinician —" : field.value}
          </p>
          {field.sourceQuote && (
            <p className="mt-1 border-l-2 border-accent/30 pl-2 text-[11px] italic text-muted-foreground">
              “{field.sourceQuote}”
            </p>
          )}
          <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-muted">
            <ChevronRight size={10} className="shrink-0" />
            <span className="break-all">{field.source_path}</span>
          </p>
          {field.note && <p className="mt-1 text-[10px] text-muted">{field.note}</p>}
        </div>
      </div>
    </div>
  );
}

export function FormsReviewPanel({ patientId }: FormsReviewPanelProps) {
  const { filledForms, updateFormStatus } = useAppStore();
  const forms = filledForms.filter((f) => f.patientId === patientId);

  const [selectedId, setSelectedId] = useState<string | null>(forms[0]?.id ?? null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [unverifiedOnly, setUnverifiedOnly] = useState(false);

  if (forms.length === 0) {
    return (
      <Region title="Automated Forms" subtitle="No forms generated for this patient">
        <p className="py-8 text-center text-sm text-muted">
          The form-automation engine has not produced any drafts for this patient.
        </p>
      </Region>
    );
  }

  const selected = forms.find((f) => f.id === selectedId) ?? forms[0];
  const def = getFormDefinition(selected.id);
  const fields = def?.fields.filter((f) => (f.kind === "text" ? f.value !== "" : !!f.exportValue) || !f.verified) ?? [];
  const shownFields = unverifiedOnly ? fields.filter((f) => !f.verified) : fields;

  const handleReject = (id: string) => {
    if (rejectReason.trim()) {
      updateFormStatus(id, "rejected", rejectReason.trim());
      setRejectingId(null);
      setRejectReason("");
    }
  };

  return (
    <div className="space-y-4">
      <Region
        title="Automated Forms"
        subtitle="AI drafted these official forms from the chart — review the provenance and approve before submitting"
        action={<Badge variant="ai">{forms.filter((f) => f.status === "pending_review").length} pending review</Badge>}
      >
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {forms.map((f) => {
            const isActive = f.id === selected.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setSelectedId(f.id)}
                className={cn(
                  "rounded-2xl border p-3 text-left transition-all",
                  isActive ? "border-accent/40 ring-1 ring-accent/20" : "border-border-subtle hover:bg-surface-elevated"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-border-subtle px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {f.formCode}
                  </span>
                  <StatusBadge status={f.status} />
                </div>
                <h3 className="mt-2 text-sm font-semibold leading-snug">{f.title}</h3>
                <p className="mt-0.5 text-[11px] text-muted">{f.issuer}</p>
                <div className="mt-2 flex items-center gap-2 text-[10px]">
                  <span className="flex items-center gap-1 text-accent">
                    <ShieldCheck size={11} /> {f.verifiedCount} verified
                  </span>
                  {f.unverifiedCount > 0 && (
                    <span className="flex items-center gap-1 text-warning">
                      <AlertTriangle size={11} /> {f.unverifiedCount} unverified
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </Region>

      <Region
        title={`${selected.formCode} — ${selected.title}`}
        subtitle={selected.triggerContext}
        variant="highlight"
        action={<StatusBadge status={selected.status} />}
      >
        <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
          <a
            href={selected.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg glass-inset px-2.5 py-1 text-muted-foreground hover:text-foreground"
          >
            <ExternalLink size={12} /> Official source ({selected.issuer})
          </a>
          <a
            href={selected.blankPdf}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg glass-inset px-2.5 py-1 text-muted-foreground hover:text-foreground"
          >
            <FileText size={12} /> Blank template
          </a>
          <a
            href={selected.filledPdf}
            download
            className="inline-flex items-center gap-1 rounded-lg glass-inset px-2.5 py-1 text-muted-foreground hover:text-foreground"
          >
            <Download size={12} /> Download filled PDF
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_1fr]">
          {/* The actual filled official PDF */}
          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface">
            <div className="flex items-center gap-2 border-b border-border-subtle px-3 py-2">
              <FileText size={13} className="text-accent" />
              <span className="text-xs font-medium">Filled official PDF</span>
            </div>
            <iframe
              key={selected.id}
              src={`${selected.filledPdf}#view=FitH`}
              title={`${selected.formCode} filled`}
              className="h-[640px] w-full bg-white"
            />
          </div>

          {/* Field-level provenance */}
          <div className="flex min-h-0 flex-col">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold text-muted-foreground">
                Field provenance · {fields.length} fields
              </p>
              <button
                type="button"
                onClick={() => setUnverifiedOnly((v) => !v)}
                className={cn(
                  "rounded-lg px-2 py-0.5 text-[10px] font-medium",
                  unverifiedOnly ? "bg-warning-subtle text-warning" : "glass-inset text-muted"
                )}
              >
                {unverifiedOnly ? "Showing unverified" : "Show unverified only"}
              </button>
            </div>
            <div className="max-h-[600px] space-y-2 overflow-y-auto pr-1">
              {shownFields.map((f) => (
                <FieldRow key={f.pdfField} field={f} />
              ))}
            </div>
          </div>
        </div>

        {/* Decision bar */}
        <div className="mt-4 border-t border-border-subtle pt-4">
          {selected.status === "rejected" && selected.rejectReason && (
            <p className="mb-3 text-xs italic text-danger">Override: {selected.rejectReason}</p>
          )}

          {rejectingId === selected.id ? (
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Reason for rejecting this draft (required)"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs outline-none focus:border-accent"
              />
              <div className="flex gap-2">
                <Button size="sm" variant="danger" onClick={() => handleReject(selected.id)}>
                  Confirm reject
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setRejectingId(null);
                    setRejectReason("");
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              {selected.status === "pending_review" && (
                <>
                  <Button size="md" variant="primary" onClick={() => updateFormStatus(selected.id, "approved")}>
                    <Check size={14} /> Approve filled data
                  </Button>
                  <Button size="md" variant="ghost" onClick={() => setRejectingId(selected.id)}>
                    <X size={14} /> Reject
                  </Button>
                  {selected.unverifiedCount > 0 && (
                    <span className="text-[11px] text-warning">
                      {selected.unverifiedCount} field(s) unverified — confirm before approving
                    </span>
                  )}
                </>
              )}
              {selected.status === "approved" && (
                <>
                  <Button size="md" variant="primary" onClick={() => updateFormStatus(selected.id, "submitted")}>
                    <Send size={14} /> Submit to {selected.issuer}
                  </Button>
                  <Button size="md" variant="ghost" onClick={() => updateFormStatus(selected.id, "pending_review")}>
                    <RotateCcw size={14} /> Re-open
                  </Button>
                </>
              )}
              {selected.status === "submitted" && (
                <span className="inline-flex items-center gap-1.5 text-xs text-ai">
                  <Send size={14} /> Submitted to {selected.issuer}. Logged to the audit rail.
                </span>
              )}
              {selected.status === "rejected" && (
                <Button size="md" variant="secondary" onClick={() => updateFormStatus(selected.id, "pending_review")}>
                  <RotateCcw size={14} /> Re-open for review
                </Button>
              )}
            </div>
          )}
        </div>
      </Region>
    </div>
  );
}
