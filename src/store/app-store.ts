"use client";

import { create } from "zustand";
import type {
  AuditEvent,
  HiddenNote,
  InboxItem,
  PrepAgendaItem,
  PrepChecklistItem,
  SignOffItem,
  SignOffStatus,
  UserRole,
  InboxStatus,
  AgendaStatus,
  CarePlanAction,
  PatientCheckInItem,
  MockActionType,
  CarePlanStatus,
  FilledForm,
  FormStatus,
} from "@/types";
import { inboxItems as seedInbox } from "@/lib/mock-data/inbox";
import { prepAgendaItems, prepChecklists, hiddenNotes } from "@/lib/mock-data/events";
import { seedAuditEvents, seedSignOffItems } from "@/lib/mock-data/audit-seed";
import { carePlanActions as seedCarePlan, patientCheckInItems as seedCheckIn } from "@/lib/mock-data/care-plan";
import { filledForms as seedForms } from "@/lib/mock-data/forms";
import { applyTheme, storeTheme, type Theme } from "@/lib/theme";

interface InboxFilters {
  priority: string;
  patient: string;
  riskLevel: string;
  status: string;
  owner: string;
}

interface AppState {
  role: UserRole;
  theme: Theme;
  auditRailOpen: boolean;
  selectedPatientId: string | null;
  activeEventId: string | null;
  replayEventId: string | null;

  inboxItems: InboxItem[];
  filters: InboxFilters;
  agendaItems: PrepAgendaItem[];
  checklistItems: PrepChecklistItem[];
  hiddenNotesState: HiddenNote[];
  auditEvents: AuditEvent[];
  signOffItems: SignOffItem[];
  carePlanActions: CarePlanAction[];
  checkInItems: PatientCheckInItem[];
  executedMockActions: string[];
  filledForms: FilledForm[];

  setRole: (role: UserRole) => void;
  toggleTheme: () => void;
  setAuditRailOpen: (open: boolean) => void;
  setSelectedPatient: (id: string | null) => void;
  setActiveEvent: (id: string | null) => void;
  setReplayEvent: (id: string | null) => void;
  setFilters: (filters: Partial<InboxFilters>) => void;

  inboxAction: (itemId: string, action: string, details?: string) => void;
  updateAgendaItem: (id: string, decision: "accept" | "edit" | "reject", editedLabel?: string, overrideReason?: string) => void;
  toggleChecklistItem: (id: string) => void;
  revealHiddenNote: (patientId: string) => void;
  signOffAction: (id: string, status: SignOffStatus, overrideReason?: string) => void;
  addAuditEvent: (event: Omit<AuditEvent, "id" | "timestamp">) => void;
  updateCarePlanAction: (id: string, status: CarePlanStatus, rejectReason?: string) => void;
  executeMockAction: (patientId: string, action: MockActionType, label: string) => void;
  confirmCheckInItem: (id: string) => void;
  updateFormStatus: (id: string, status: FormStatus, rejectReason?: string) => void;

  getPendingSignOffCount: (patientId?: string) => number;
  canCompletePrep: (patientId: string) => boolean;
  getPendingCarePlanCount: (patientId: string) => number;
  getPendingFormsCount: (patientId: string) => number;
}

let auditCounter = 100;

function createAuditEntry(
  partial: Omit<AuditEvent, "id" | "timestamp">
): AuditEvent {
  auditCounter += 1;
  return {
    ...partial,
    id: `aud-${auditCounter}`,
    timestamp: new Date().toISOString(),
  };
}

export const useAppStore = create<AppState>((set, get) => ({
  role: "clinician",
  theme: "dark",
  auditRailOpen: false,
  selectedPatientId: "pat-001",
  activeEventId: null,
  replayEventId: null,

  inboxItems: seedInbox,
  filters: { priority: "all", patient: "all", riskLevel: "all", status: "all", owner: "all" },
  agendaItems: prepAgendaItems,
  checklistItems: prepChecklists,
  hiddenNotesState: hiddenNotes,
  auditEvents: seedAuditEvents,
  signOffItems: seedSignOffItems,
  carePlanActions: seedCarePlan,
  checkInItems: seedCheckIn,
  executedMockActions: [],
  filledForms: seedForms,

  setRole: (role) => set({ role }),
  toggleTheme: () =>
    set((s) => {
      const next: Theme = s.theme === "light" ? "dark" : "light";
      storeTheme(next);
      applyTheme(next);
      return { theme: next };
    }),
  setAuditRailOpen: (open) => set({ auditRailOpen: open }),
  setSelectedPatient: (id) => set({ selectedPatientId: id }),
  setActiveEvent: (id) => set({ activeEventId: id }),
  setReplayEvent: (id) => set({ replayEventId: id }),
  setFilters: (filters) => set((s) => ({ filters: { ...s.filters, ...filters } })),

  inboxAction: (itemId, action, details) => {
    const statusMap: Record<string, InboxStatus> = {
      delegate: "delegated",
      snooze: "snoozed",
      resolve: "resolved",
      convert: "converted",
    };
    const newStatus = statusMap[action];
    set((s) => ({
      inboxItems: s.inboxItems.map((item) =>
        item.id === itemId
          ? { ...item, status: newStatus ?? item.status, owner: action === "delegate" ? "Jamie Torres, MA" : item.owner }
          : item
      ),
      auditEvents: [
        createAuditEntry({
          patientId: s.inboxItems.find((i) => i.id === itemId)?.patientId ?? "",
          actorType: "clinician",
          actorId: "Dr. Chen",
          eventType: action === "delegate" ? "delegated" : "inbox_action",
          targetObject: itemId,
          afterValue: action,
          explanation: details ?? `Inbox action: ${action}`,
          signOffRequired: false,
          signOffStatus: "approved",
          modelActionType: action === "delegate" ? "delegated" : undefined,
        }),
        ...s.auditEvents,
      ],
    }));
  },

  updateAgendaItem: (id, decision, editedLabel, overrideReason) => {
    const statusMap: Record<string, AgendaStatus> = {
      accept: "accepted",
      edit: "edited",
      reject: "rejected",
    };
    set((s) => {
      const item = s.agendaItems.find((a) => a.id === id);
      return {
        agendaItems: s.agendaItems.map((a) =>
          a.id === id
            ? {
                ...a,
                status: statusMap[decision],
                clinicianDecision: decision,
                editedLabel: decision === "edit" ? editedLabel : a.editedLabel,
              }
            : a
        ),
        auditEvents: [
          createAuditEntry({
            patientId: item?.patientId ?? "",
            actorType: "clinician",
            actorId: "Dr. Chen",
            eventType: "agenda_decision",
            targetObject: id,
            beforeValue: item?.label,
            afterValue: decision === "edit" ? editedLabel : decision,
            explanation: overrideReason ?? `Clinician ${decision}ed agenda item`,
            signOffRequired: false,
            signOffStatus: "approved",
            overrideReason: decision === "reject" ? overrideReason : undefined,
          }),
          ...s.auditEvents,
        ],
      };
    });
  },

  toggleChecklistItem: (id) => {
    set((s) => {
      const item = s.checklistItems.find((c) => c.id === id);
      const nowCompleted = !item?.completed;
      return {
        checklistItems: s.checklistItems.map((c) =>
          c.id === id
            ? {
                ...c,
                completed: nowCompleted,
                completedBy: nowCompleted ? "Jamie Torres, MA" : undefined,
                completedAt: nowCompleted ? new Date().toISOString() : undefined,
              }
            : c
        ),
        auditEvents: [
          createAuditEntry({
            patientId: item?.patientId ?? "",
            actorType: "support",
            actorId: "Jamie Torres, MA",
            eventType: "prep_task_completed",
            targetObject: id,
            afterValue: nowCompleted ? "completed" : "reopened",
            explanation: `Prep task ${nowCompleted ? "marked complete" : "reopened"}: ${item?.label}`,
            signOffRequired: false,
            signOffStatus: "approved",
          }),
          ...s.auditEvents,
        ],
      };
    });
  },

  revealHiddenNote: (patientId) => {
    set((s) => ({
      hiddenNotesState: s.hiddenNotesState.map((n) =>
        n.patientId === patientId ? { ...n, revealed: true } : n
      ),
      auditEvents: [
        createAuditEntry({
          patientId,
          actorType: "clinician",
          actorId: "Dr. Chen",
          eventType: "hidden_note_surfaced",
          targetObject: s.hiddenNotesState.find((n) => n.patientId === patientId)?.id ?? "",
          afterValue: "Note revealed by clinician",
          explanation: "Clinician viewed buried specialist note during visit.",
          signOffRequired: false,
          signOffStatus: "approved",
        }),
        ...s.auditEvents,
      ],
    }));
  },

  signOffAction: (id, status, overrideReason) => {
    set((s) => {
      const item = s.signOffItems.find((so) => so.id === id);
      return {
        signOffItems: s.signOffItems.map((so) => (so.id === id ? { ...so, status } : so)),
        auditEvents: [
          createAuditEntry({
            patientId: item?.patientId ?? "",
            actorType: "clinician",
            actorId: "Dr. Chen",
            eventType: "sign_off",
            targetObject: id,
            afterValue: status,
            explanation: overrideReason ?? `Sign-off ${status}: ${item?.label}`,
            signOffRequired: true,
            signOffStatus: status,
            overrideReason: status === "rejected" ? overrideReason : undefined,
          }),
          ...s.auditEvents,
        ],
      };
    });
  },

  addAuditEvent: (partial) => {
    set((s) => ({
      auditEvents: [createAuditEntry(partial), ...s.auditEvents],
    }));
  },

  updateCarePlanAction: (id, status, rejectReason) => {
    set((s) => {
      const item = s.carePlanActions.find((a) => a.id === id);
      return {
        carePlanActions: s.carePlanActions.map((a) =>
          a.id === id ? { ...a, status, rejectReason: status === "rejected" ? rejectReason : undefined } : a
        ),
        auditEvents: [
          createAuditEntry({
            patientId: item?.patientId ?? "",
            actorType: "clinician",
            actorId: "Dr. Chen",
            eventType: "care_plan_decision",
            targetObject: id,
            beforeValue: "suggested",
            afterValue: status,
            explanation:
              rejectReason ??
              `Care plan action ${status}: ${item?.label}`,
            signOffRequired: false,
            signOffStatus: status === "rejected" ? "rejected" : "approved",
            overrideReason: rejectReason,
            sourceInputs: [item?.source ?? ""],
            modelActionType: "recommended",
          }),
          ...s.auditEvents,
        ],
      };
    });
  },

  executeMockAction: (patientId, action, label) => {
    const actionKey = `${patientId}-${action}-${label}`;
    set((s) => ({
      executedMockActions: [...s.executedMockActions, actionKey],
      auditEvents: [
        createAuditEntry({
          patientId,
          actorType: "clinician",
          actorId: "Dr. Chen",
          eventType: "mock_action_executed",
          targetObject: action,
          afterValue: label,
          explanation: `One-click action executed: ${label}`,
          signOffRequired: false,
          signOffStatus: "approved",
          modelActionType: "recommended",
        }),
        ...s.auditEvents,
      ],
    }));
  },

  confirmCheckInItem: (id) => {
    set((s) => {
      const item = s.checkInItems.find((c) => c.id === id);
      return {
        checkInItems: s.checkInItems.map((c) =>
          c.id === id ? { ...c, status: "confirmed" as const } : c
        ),
        auditEvents: [
          createAuditEntry({
            patientId: item?.patientId ?? "",
            actorType: "clinician",
            actorId: "Dr. Chen",
            eventType: "checkin_received",
            targetObject: id,
            afterValue: item?.patientResponse,
            explanation: `Clinician reviewed patient check-in: ${item?.question}`,
            signOffRequired: false,
            signOffStatus: "approved",
          }),
          ...s.auditEvents,
        ],
      };
    });
  },

  updateFormStatus: (id, status, rejectReason) => {
    set((s) => {
      const form = s.filledForms.find((f) => f.id === id);
      const verb =
        status === "approved" ? "approved" : status === "rejected" ? "rejected" : status === "submitted" ? "submitted" : "reviewed";
      return {
        filledForms: s.filledForms.map((f) =>
          f.id === id ? { ...f, status, rejectReason: status === "rejected" ? rejectReason : undefined } : f
        ),
        auditEvents: [
          createAuditEntry({
            patientId: form?.patientId ?? "",
            actorType: "clinician",
            actorId: "Dr. Chen",
            eventType: "form_decision",
            targetObject: form ? `${form.formCode} — ${form.title}` : id,
            beforeValue: form?.status,
            afterValue: status,
            explanation:
              rejectReason ??
              `${form?.formCode ?? "Form"} ${verb} by clinician (${form?.verifiedCount ?? 0} fields chart-verified, ${form?.unverifiedCount ?? 0} unverified).`,
            signOffRequired: true,
            signOffStatus: status === "rejected" ? "rejected" : "approved",
            overrideReason: rejectReason,
            modelActionType: "auto-filled",
          }),
          ...s.auditEvents,
        ],
      };
    });
  },

  getPendingSignOffCount: (patientId) => {
    const items = get().signOffItems;
    const filtered = patientId ? items.filter((i) => i.patientId === patientId) : items;
    return filtered.filter((i) => i.required && i.status === "pending").length;
  },

  canCompletePrep: (patientId) => {
    const items = get().signOffItems.filter((i) => i.patientId === patientId && i.required);
    return items.every((i) => i.status !== "pending");
  },

  getPendingCarePlanCount: (patientId) => {
    return get().carePlanActions.filter(
      (a) => a.patientId === patientId && a.status === "suggested"
    ).length;
  },

  getPendingFormsCount: (patientId) => {
    return get().filledForms.filter(
      (f) => f.patientId === patientId && f.status === "pending_review"
    ).length;
  },
}));
