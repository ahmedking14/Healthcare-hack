import type { CarePlanAction, CoveringBrief, PatientCheckInItem } from "@/types";

export const carePlanActions: CarePlanAction[] = [
  {
    id: "cpa-001-1",
    patientId: "pat-001",
    label: "Order repeat A1c",
    detail: "Recheck in 3 months to monitor response to therapy intensification",
    type: "lab",
    source: "Agenda: uncontrolled diabetes · ADA guidelines",
    dueDate: "2026-09-17",
    status: "suggested",
    confidence: 0.94,
  },
  {
    id: "cpa-001-2",
    patientId: "pat-001",
    label: "Refer ophthalmology — diabetic eye exam",
    detail: "Annual retinal exam overdue 6 months per HEDIS",
    type: "referral",
    source: "Care gap alert",
    dueDate: "2026-07-15",
    status: "suggested",
    confidence: 0.91,
  },
  {
    id: "cpa-001-3",
    patientId: "pat-001",
    label: "Schedule endocrinology follow-up",
    detail: "Re-engage Dr. Patel — prior insulin recommendation unresolved",
    type: "follow_up",
    source: "Buried endo note · missed appointment 05/01",
    dueDate: "2026-07-01",
    status: "suggested",
    confidence: 0.88,
  },
  {
    id: "cpa-001-4",
    patientId: "pat-001",
    label: "Refill metformin 1000mg BID",
    detail: "Patient reported running out — glucose rising during gap",
    type: "medication",
    source: "Patient portal message",
    status: "suggested",
    confidence: 0.96,
  },
  {
    id: "cpa-002-1",
    patientId: "pat-002",
    label: "Track pending BNP result",
    detail: "Ordered 06/17 at post-discharge visit — alert if not resulted in 48h",
    type: "lab",
    source: "Pending orders",
    dueDate: "2026-06-21",
    status: "suggested",
    confidence: 0.92,
  },
  {
    id: "cpa-002-2",
    patientId: "pat-002",
    label: "Initiate spironolactone 25mg daily",
    detail: "GDMT gap per cardiology — MRA not yet started",
    type: "medication",
    source: "Cardiology note 05/20",
    status: "suggested",
    confidence: 0.87,
  },
  {
    id: "cpa-002-3",
    patientId: "pat-002",
    label: "Book cardiology follow-up in 2 weeks",
    detail: "Post-decompensation — reassess volume status and GDMT",
    type: "follow_up",
    source: "Visit agenda",
    dueDate: "2026-07-04",
    status: "suggested",
    confidence: 0.90,
  },
  {
    id: "cpa-003-1",
    patientId: "pat-003",
    label: "Reschedule behavioral health — CBT",
    detail: "3 consecutive no-shows — outreach required",
    type: "follow_up",
    source: "Caregiver concern message",
    dueDate: "2026-06-25",
    status: "suggested",
    confidence: 0.89,
  },
  {
    id: "cpa-003-2",
    patientId: "pat-003",
    label: "Administer PHQ-9 at visit",
    detail: "Depression screen overdue 3 months — required before med changes",
    type: "screening",
    source: "Care gap protocol",
    status: "suggested",
    confidence: 0.93,
  },
  {
    id: "cpa-003-3",
    patientId: "pat-003",
    label: "Refer structured PT program",
    detail: "Pain management consult recommends multimodal approach over opioid escalation",
    type: "referral",
    source: "Pain management note 05/01",
    dueDate: "2026-07-15",
    status: "suggested",
    confidence: 0.85,
  },
];

export const coveringBriefs: CoveringBrief[] = [
  {
    patientId: "pat-001",
    coveringFor: "Dr. Sarah Chen",
    visitReason: "Diabetes follow-up — patient messaged about rising glucose",
    criticalPoints: [
      "A1c worsened to 9.2% (was 8.9% four months ago)",
      "Patient ran out of metformin — fasting glucose 180–210 for 5 days",
      "Endocrinology recommended insulin at 8.9% — patient declined due to needle anxiety",
      "Missed endo follow-up on 05/01 — needs re-engagement",
    ],
    lastVisitSummary: "11/10/2025: Metformin increased to 1000mg BID. BP elevated at 148/92.",
    openLoops: ["Diabetic eye exam overdue 6 months", "Pre-visit questionnaire not completed"],
  },
  {
    patientId: "pat-002",
    coveringFor: "Dr. Sarah Chen",
    visitReason: "Post-discharge CHF check — patient reports weight gain and dyspnea",
    criticalPoints: [
      "Discharged 06/12 after CHF exacerbation — furosemide increased to 40mg",
      "Patient gained 4 lbs since discharge with increased SOB and leg swelling",
      "GDMT incomplete — on 2 of 4 pillars (no MRA or SGLT2i)",
      "BNP ordered 06/17 — result still pending",
    ],
    lastVisitSummary: "06/12/2026: Discharge from Metro General. Med changes per discharge summary.",
    openLoops: ["Discharge summary not acknowledged", "Daily weight log not received"],
  },
  {
    patientId: "pat-003",
    coveringFor: "Dr. Sarah Chen",
    visitReason: "Chronic pain follow-up — caregiver flagged mood concerns",
    criticalPoints: [
      "Spouse reports isolation, medication non-adherence, missed therapy",
      "3 consecutive BH appointment no-shows",
      "Tramadol partial response — patient requesting stronger pain control",
      "Pain consult explicitly recommends against opioid escalation",
    ],
    lastVisitSummary: "04/10/2026: Psychiatry intake — duloxetine 60mg started, CBT referral placed.",
    openLoops: ["PHQ-9 overdue 3 months", "BH clinic outreach pending"],
  },
];

export const patientCheckInItems: PatientCheckInItem[] = [
  {
    id: "ci-001-1",
    patientId: "pat-001",
    question: "What would you like to discuss at today's visit?",
    patientResponse: "My blood sugar has been high all week and I ran out of my diabetes pills.",
    status: "confirmed",
    submittedAt: "2026-06-19T18:30:00Z",
  },
  {
    id: "ci-001-2",
    patientId: "pat-001",
    question: "Have you checked your blood sugar at home recently?",
    patientResponse: "Yes — fasting readings 180–210 for the past 5 days.",
    status: "confirmed",
    submittedAt: "2026-06-19T18:31:00Z",
  },
  {
    id: "ci-001-3",
    patientId: "pat-001",
    question: "Are you taking all medications as prescribed?",
    patientResponse: "No — I ran out of metformin about a week ago.",
    status: "confirmed",
    submittedAt: "2026-06-19T18:31:00Z",
  },
  {
    id: "ci-001-4",
    patientId: "pat-001",
    question: "Any new symptoms since your last visit?",
    patientResponse: "More thirsty and tired than usual. No chest pain or vision changes.",
    status: "confirmed",
    submittedAt: "2026-06-19T18:32:00Z",
  },
  {
    id: "ci-002-1",
    patientId: "pat-002",
    question: "What would you like to discuss at today's visit?",
    patientResponse: "I'm more short of breath and my legs are swollen. Gained about 4 pounds.",
    status: "confirmed",
    submittedAt: "2026-06-19T07:00:00Z",
  },
  {
    id: "ci-002-2",
    patientId: "pat-002",
    question: "Have you been weighing yourself daily?",
    patientResponse: "Missed a few days this week. Weight was 182 lbs this morning (was 178 at discharge).",
    status: "confirmed",
    submittedAt: "2026-06-19T07:01:00Z",
  },
  {
    id: "ci-003-1",
    patientId: "pat-003",
    question: "What would you like to discuss at today's visit?",
    patientResponse: "Pain isn't controlled. Tramadol isn't helping as much.",
    status: "confirmed",
    submittedAt: "2026-06-18T20:00:00Z",
  },
  {
    id: "ci-003-2",
    patientId: "pat-003",
    question: "How would you rate your mood this past week (1–10)?",
    patientResponse: "4 — lower than usual. Hard to get motivated.",
    status: "confirmed",
    submittedAt: "2026-06-18T20:01:00Z",
  },
  {
    id: "ci-003-3",
    patientId: "pat-003",
    question: "Are you taking duloxetine regularly?",
    patientResponse: "Not every day — maybe 4–5 days per week.",
    status: "confirmed",
    submittedAt: "2026-06-18T20:01:00Z",
  },
];

export function getCoveringBrief(patientId: string): CoveringBrief | undefined {
  return coveringBriefs.find((b) => b.patientId === patientId);
}

export function getCheckInItems(patientId: string): PatientCheckInItem[] {
  return patientCheckInItems.filter((i) => i.patientId === patientId);
}

export const quickActionsByPatient: Record<
  string,
  { type: import("@/types").MockActionType; label: string; description: string; executeLabel: string }[]
> = {
  "pat-001": [
    { type: "lab", label: "Queue lab", description: "Order repeat A1c and BMP", executeLabel: "A1c + BMP queued" },
    { type: "referral", label: "Draft referral", description: "Ophthalmology — diabetic eye exam overdue", executeLabel: "Ophthalmology referral drafted" },
    { type: "follow_up", label: "Schedule follow-up", description: "Return visit in 3 months for A1c recheck", executeLabel: "Follow-up in 3 months scheduled" },
  ],
  "pat-002": [
    { type: "lab", label: "Queue lab", description: "Track pending BNP — escalate if not resulted", executeLabel: "BNP follow-up queued" },
    { type: "referral", label: "Draft referral", description: "Cardiology — GDMT optimization", executeLabel: "Cardiology referral drafted" },
    { type: "follow_up", label: "Schedule follow-up", description: "Post-decompensation check in 2 weeks", executeLabel: "Follow-up in 2 weeks scheduled" },
  ],
  "pat-003": [
    { type: "lab", label: "Queue screening", description: "PHQ-9 + GAD-7 at check-in", executeLabel: "PHQ-9 screening queued" },
    { type: "referral", label: "Draft referral", description: "Structured PT program per pain consult", executeLabel: "PT referral drafted" },
    { type: "follow_up", label: "Schedule follow-up", description: "Behavioral health re-engagement", executeLabel: "BH follow-up scheduled" },
  ],
};
