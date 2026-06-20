import type {
  ClinicalEvent,
  HiddenNote,
  GuidelineNudge,
  UnresolvedLoop,
  LabResult,
  PrepAgendaItem,
  PrepChecklistItem,
  PrepPacket,
} from "@/types";

export const clinicalEvents: ClinicalEvent[] = [
  {
    id: "evt-001-01",
    patientId: "pat-001",
    type: "abnormal_lab",
    date: "2026-06-17",
    title: "A1c 9.2%",
    summary: "Hemoglobin A1c elevated at 9.2%, up from 8.9% four months prior.",
    sourceType: "Lab",
    sourceReference: "Quest Diagnostics",
    unresolved: true,
    relevanceNote: "Directly relevant to today's visit agenda — glycemic control.",
  },
  {
    id: "evt-001-02",
    patientId: "pat-001",
    type: "patient_message",
    date: "2026-06-19",
    title: "Glucose trend message",
    summary: "Patient reports fasting glucose 180-210 for 5 days; metformin refill lapsed.",
    sourceType: "Patient Portal",
    sourceReference: "inb-001",
    unresolved: true,
  },
  {
    id: "evt-001-03",
    patientId: "pat-001",
    type: "medication_change",
    date: "2025-11-10",
    title: "Metformin dose increased",
    summary: "Metformin increased to 1000mg BID. No subsequent insulin initiation.",
    sourceType: "Progress Note",
    sourceReference: "Dr. Chen — 11/10/2025",
    unresolved: false,
  },
  {
    id: "evt-001-04",
    patientId: "pat-001",
    type: "specialist_note",
    date: "2026-03-12",
    title: "Endocrinology consult",
    summary: "Insulin intensification recommended; patient declined. Revisit if A1c >8%.",
    sourceType: "Specialist Note",
    sourceReference: "Dr. Patel, Endocrinology",
    unresolved: true,
    relevanceNote: "Buried note — key to understanding prior insulin discussion.",
  },
  {
    id: "evt-001-05",
    patientId: "pat-001",
    type: "referral",
    date: "2026-01-15",
    title: "Endocrinology referral",
    summary: "Referral placed for uncontrolled T2DM. One visit completed; follow-up missed.",
    sourceType: "Referral",
    sourceReference: "Endocrinology — Dr. Patel",
    unresolved: true,
  },
  {
    id: "evt-001-06",
    patientId: "pat-001",
    type: "abnormal_lab",
    date: "2026-02-14",
    title: "A1c 8.9%",
    summary: "Prior A1c at 8.9%, above target of <7%.",
    sourceType: "Lab",
    sourceReference: "Quest Diagnostics",
    unresolved: false,
  },
  {
    id: "evt-001-07",
    patientId: "pat-001",
    type: "missed_task",
    date: "2026-05-01",
    title: "Missed endo follow-up",
    summary: "Patient no-showed endocrinology follow-up scheduled 05/01/2026.",
    sourceType: "Scheduling",
    sourceReference: "Endocrinology clinic",
    unresolved: true,
  },
  {
    id: "evt-001-08",
    patientId: "pat-001",
    type: "patient_message",
    date: "2026-06-19",
    title: "Medication refill concern",
    summary: "Patient out of metformin; glucose rising.",
    sourceType: "Patient Portal",
    sourceReference: "inb-001",
    unresolved: true,
  },
  {
    id: "evt-001-09",
    patientId: "pat-001",
    type: "abnormal_lab",
    date: "2025-10-20",
    title: "BP elevated in clinic",
    summary: "Office BP 148/92. Lisinopril continued at current dose.",
    sourceType: "Vitals",
    sourceReference: "Visit 10/20/2025",
    unresolved: false,
  },
  {
    id: "evt-001-10",
    patientId: "pat-001",
    type: "missed_task",
    date: "2025-12-01",
    title: "Diabetic eye exam overdue",
    summary: "Annual retinal exam not completed — overdue 6 months.",
    sourceType: "Care Gap",
    sourceReference: "HEDIS measure",
    unresolved: true,
  },
  {
    id: "evt-002-01",
    patientId: "pat-002",
    type: "admission",
    date: "2026-06-10",
    title: "CHF exacerbation admission",
    summary: "Admitted for acute decompensated heart failure. IV diuresis, discharged 06/12.",
    sourceType: "Hospital",
    sourceReference: "Metro General — Discharge Summary",
    unresolved: false,
  },
  {
    id: "evt-002-02",
    patientId: "pat-002",
    type: "medication_change",
    date: "2026-06-12",
    title: "Discharge med changes",
    summary: "Furosemide increased to 40mg daily. Carvedilol continued.",
    sourceType: "Discharge Summary",
    sourceReference: "Metro General",
    unresolved: false,
  },
  {
    id: "evt-002-03",
    patientId: "pat-002",
    type: "patient_message",
    date: "2026-06-19",
    title: "Weight gain + dyspnea",
    summary: "4 lb weight gain, increased SOB, leg swelling since discharge.",
    sourceType: "Patient Portal",
    sourceReference: "inb-005",
    unresolved: true,
  },
  {
    id: "evt-002-04",
    patientId: "pat-002",
    type: "ed_visit",
    date: "2026-05-28",
    title: "ED visit — dyspnea",
    summary: "Presented with dyspnea, diagnosed CHF exacerbation, sent home with diuretic adjustment.",
    sourceType: "ED Record",
    sourceReference: "Metro General ED",
    unresolved: false,
  },
  {
    id: "evt-002-05",
    patientId: "pat-002",
    type: "specialist_note",
    date: "2026-05-20",
    title: "Cardiology GDMT note",
    summary: "EF 35%. Recommend adding MRA and SGLT2i if tolerated.",
    sourceType: "Specialist Note",
    sourceReference: "Dr. Kim, Cardiology",
    unresolved: true,
    relevanceNote: "Guideline-directed therapy incomplete — relevant to current decompensation.",
  },
  {
    id: "evt-002-06",
    patientId: "pat-002",
    type: "abnormal_lab",
    date: "2026-06-12",
    title: "Creatinine 1.8",
    summary: "Creatinine elevated at 1.8 mg/dL (baseline 1.4). CKD stage 3.",
    sourceType: "Lab",
    sourceReference: "Hospital labs",
    unresolved: true,
  },
  {
    id: "evt-002-07",
    patientId: "pat-002",
    type: "missed_task",
    date: "2026-06-17",
    title: "Pending BNP",
    summary: "BNP ordered at post-discharge visit — result not yet available.",
    sourceType: "Orders",
    sourceReference: "Post-discharge follow-up",
    unresolved: true,
  },
  {
    id: "evt-002-08",
    patientId: "pat-002",
    type: "medication_change",
    date: "2026-04-01",
    title: "Apixaban continued",
    summary: "Apixaban 5mg BID for atrial fibrillation — no changes.",
    sourceType: "Progress Note",
    sourceReference: "Dr. Chen",
    unresolved: false,
  },
  {
    id: "evt-003-01",
    patientId: "pat-003",
    type: "specialist_note",
    date: "2026-04-10",
    title: "Psychiatry intake",
    summary: "MDD diagnosed. Started duloxetine 60mg. Referred to weekly CBT.",
    sourceType: "Specialist Note",
    sourceReference: "Dr. Rivera, Psychiatry",
    unresolved: false,
  },
  {
    id: "evt-003-02",
    patientId: "pat-003",
    type: "medication_change",
    date: "2026-04-10",
    title: "Duloxetine initiated",
    summary: "Duloxetine 60mg daily for MDD and chronic pain.",
    sourceType: "Psychiatry Note",
    sourceReference: "Dr. Rivera",
    unresolved: false,
  },
  {
    id: "evt-003-03",
    patientId: "pat-003",
    type: "patient_message",
    date: "2026-06-18",
    title: "Pain management request",
    summary: "Tramadol ineffective; pain 7/10 most days.",
    sourceType: "Patient Portal",
    sourceReference: "inb-009",
    unresolved: true,
  },
  {
    id: "evt-003-04",
    patientId: "pat-003",
    type: "missed_task",
    date: "2026-06-10",
    title: "Missed PHQ-9 screening",
    summary: "Depression screening overdue by 3 months.",
    sourceType: "Care Gap",
    sourceReference: "Chronic care protocol",
    unresolved: true,
  },
  {
    id: "evt-003-05",
    patientId: "pat-003",
    type: "referral",
    date: "2026-04-10",
    title: "Behavioral health referral",
    summary: "Weekly CBT referral placed. Two sessions completed; three no-shows.",
    sourceType: "Referral",
    sourceReference: "BH clinic",
    unresolved: true,
  },
  {
    id: "evt-003-06",
    patientId: "pat-003",
    type: "patient_message",
    date: "2026-06-19",
    title: "Caregiver concern",
    summary: "Spouse reports isolation, medication non-adherence, missed therapy.",
    sourceType: "Caregiver Message",
    sourceReference: "inb-008",
    unresolved: true,
  },
  {
    id: "evt-003-07",
    patientId: "pat-003",
    type: "missed_task",
    date: "2026-06-05",
    title: "Missed BH appointment",
    summary: "No-show for CBT session 06/05/2026 — third consecutive miss.",
    sourceType: "Scheduling",
    sourceReference: "BH clinic",
    unresolved: true,
  },
  {
    id: "evt-003-08",
    patientId: "pat-003",
    type: "specialist_note",
    date: "2026-05-01",
    title: "Pain management consult",
    summary: "Recommend multimodal approach; limit opioid escalation. Consider PT referral.",
    sourceType: "Specialist Note",
    sourceReference: "Dr. Walsh, Pain Management",
    unresolved: true,
    relevanceNote: "Prior pain plan limits opioid escalation — relevant to tramadol request.",
  },
];

export const hiddenNotes: HiddenNote[] = [
  {
    id: "hn-001",
    patientId: "pat-001",
    title: "Endocrinology — Insulin Intensification Deferred",
    author: "Dr. Anika Patel, Endocrinology",
    date: "2026-03-12",
    excerpt: "Recommend adding basal insulin given A1c 8.9% despite max oral therapy. Patient declined at visit citing needle anxiety...",
    fullText:
      "Consultation for uncontrolled Type 2 DM. Current regimen: metformin 1000mg BID, glipizide 10mg daily, lisinopril 20mg. A1c 8.9%. Recommend adding basal insulin (glargine 10 units QHS) given failure to reach target on max oral therapy. Patient declined at visit citing needle anxiety and preference to 'try harder with diet.' Plan: revisit insulin discussion if A1c remains >8% at next labs. Consider GLP-1 agonist as alternative if patient remains insulin-averse. Follow-up in 3 months — patient missed subsequent appointment.",
    relevanceReason:
      "Patient's current A1c is 9.2% and glucose readings are rising. Prior endocrinology recommendation for insulin was deferred — this context is critical for today's visit.",
    revealed: false,
  },
  {
    id: "hn-002",
    patientId: "pat-002",
    title: "Cardiology — GDMT Gap Assessment",
    author: "Dr. James Kim, Cardiology",
    date: "2026-05-20",
    excerpt: "EF 35% on recent echo. Patient on ACEi and beta-blocker but not on MRA or SGLT2i. Strong recommendation to initiate...",
    fullText:
      "Heart failure with reduced ejection fraction (EF 35%). Patient on lisinopril 20mg and carvedilol 12.5mg BID with reasonable tolerance. Blood pressure 118/72, HR 68. Cr 1.8, K 4.2. Not yet on MRA (spironolactone) or SGLT2 inhibitor. Per 2022 AHA/ACC guidelines, all four pillars of GDMT should be initiated. Recommend spironolactone 25mg daily and dapagliflozin 10mg daily if renal function stable. Patient expressed cost concerns about SGLT2i at last visit.",
    relevanceReason:
      "Current decompensation may be partially related to incomplete GDMT. Cardiology note identifies specific medications to initiate.",
    revealed: false,
  },
  {
    id: "hn-003",
    patientId: "pat-003",
    title: "Pain Management — Opioid Escalation Not Recommended",
    author: "Dr. Lisa Walsh, Pain Management",
    date: "2026-05-01",
    excerpt: "Given history of MDD and current tramadol dose, recommend against opioid escalation. Multimodal approach preferred...",
    fullText:
      "Chronic low back pain with comorbid MDD and GAD. Current: tramadol 50mg TID (partial response), duloxetine 60mg, cyclobenzaprine PRN. PHQ-9 score 14 at last visit. Recommend against opioid dose escalation given psychiatric comorbidity and limited functional improvement. Prefer: structured PT program, consider gabapentin trial, optimize duloxetine (may increase to 90mg), and address BH adherence. CBT referral active but attendance poor.",
    relevanceReason:
      "Patient requesting stronger pain medication — prior pain consult explicitly recommends against escalation.",
    revealed: false,
  },
];

export const guidelineNudges: GuidelineNudge[] = [
  {
    id: "gn-001",
    patientId: "pat-001",
    title: "ADA Standards of Care — Glycemic Target",
    body: "For most non-pregnant adults with T2DM, A1c target is <7%. Individualize to <8% if hypoglycemia risk or limited life expectancy. Current A1c 9.2% warrants therapy intensification per ADA 2026 guidelines.",
    source: "American Diabetes Association",
    citation: "ADA Standards of Care in Diabetes — 2026, Section 6",
    confidence: 0.94,
  },
  {
    id: "gn-002",
    patientId: "pat-002",
    title: "AHA/ACC Heart Failure Guideline — GDMT",
    body: "For HFrEF, initiate all four medication classes (ACEi/ARB/ARNI, beta-blocker, MRA, SGLT2i) unless contraindicated. Patient currently on 2 of 4 pillars.",
    source: "AHA/ACC/HFSA",
    citation: "2022 AHA/ACC/HFSA Guideline for Management of Heart Failure",
    confidence: 0.92,
  },
  {
    id: "gn-003",
    patientId: "pat-003",
    title: "USPSTF — Depression Screening",
    body: "Screen adults for depression in clinical practices with systems for diagnosis, treatment, and follow-up. PHQ-9 overdue — rescreen before adjusting psychotropic medications.",
    source: "USPSTF",
    citation: "USPSTF Recommendation: Screening for Depression — 2023",
    confidence: 0.91,
  },
];

export const unresolvedLoops: UnresolvedLoop[] = [
  { id: "ul-001", patientId: "pat-001", type: "overdue_lab", description: "A1c resulted but not yet reviewed with patient", dueDate: "2026-06-18" },
  { id: "ul-002", patientId: "pat-001", type: "pending_referral", description: "Endocrinology follow-up missed — needs re-schedule", dueDate: "2026-05-01" },
  { id: "ul-003", patientId: "pat-001", type: "missed_follow_up", description: "Diabetic eye exam overdue 6 months" },
  { id: "ul-004", patientId: "pat-002", type: "overdue_lab", description: "BNP pending — ordered 06/17, no result", dueDate: "2026-06-19" },
  { id: "ul-005", patientId: "pat-002", type: "unsigned_item", description: "Discharge summary not yet acknowledged in chart" },
  { id: "ul-006", patientId: "pat-003", type: "missed_follow_up", description: "3 consecutive BH appointment no-shows", dueDate: "2026-06-05" },
  { id: "ul-007", patientId: "pat-003", type: "overdue_lab", description: "PHQ-9 screening overdue 3 months" },
];

export const labResults: LabResult[] = [
  { id: "lab-001-a1c", patientId: "pat-001", name: "Hemoglobin A1c", value: "9.2", unit: "%", referenceRange: "<7.0", date: "2026-06-17", abnormal: true },
  { id: "lab-001-ldl", patientId: "pat-001", name: "LDL Cholesterol", value: "118", unit: "mg/dL", referenceRange: "<100", date: "2026-02-14", abnormal: true },
  { id: "lab-001-cr", patientId: "pat-001", name: "Creatinine", value: "1.1", unit: "mg/dL", referenceRange: "0.6-1.2", date: "2026-06-17", abnormal: false },
  { id: "lab-002-bnp", patientId: "pat-002", name: "BNP", value: "Pending", unit: "pg/mL", referenceRange: "<100", date: "2026-06-17", abnormal: false },
  { id: "lab-002-cr", patientId: "pat-002", name: "Creatinine", value: "1.8", unit: "mg/dL", referenceRange: "0.6-1.2", date: "2026-06-12", abnormal: true },
  { id: "lab-002-k", patientId: "pat-002", name: "Potassium", value: "4.2", unit: "mEq/L", referenceRange: "3.5-5.0", date: "2026-06-12", abnormal: false },
];

export const prepAgendaItems: PrepAgendaItem[] = [
  { id: "ag-001-1", patientId: "pat-001", label: "Review uncontrolled diabetes — A1c 9.2%", source: "Lab result + patient message", confidence: 0.95, status: "suggested" },
  { id: "ag-001-2", patientId: "pat-001", label: "Discuss insulin intensification (prior endo recommendation)", source: "Endocrinology note 03/12", confidence: 0.88, status: "suggested" },
  { id: "ag-001-3", patientId: "pat-001", label: "Metformin refill and adherence", source: "Patient message", confidence: 0.92, status: "suggested" },
  { id: "ag-001-4", patientId: "pat-001", label: "Diabetic eye exam referral", source: "Care gap alert", confidence: 0.85, status: "suggested" },
  { id: "ag-002-1", patientId: "pat-002", label: "Assess CHF decompensation — weight gain, dyspnea", source: "Patient message + recent admission", confidence: 0.94, status: "suggested" },
  { id: "ag-002-2", patientId: "pat-002", label: "Review GDMT — initiate MRA/SGLT2i", source: "Cardiology note", confidence: 0.87, status: "suggested" },
  { id: "ag-002-3", patientId: "pat-002", label: "Follow up pending BNP result", source: "Orders", confidence: 0.90, status: "suggested" },
  { id: "ag-003-1", patientId: "pat-003", label: "Safety screen — caregiver concern about mood/isolation", source: "Caregiver message", confidence: 0.91, status: "suggested" },
  { id: "ag-003-2", patientId: "pat-003", label: "Medication adherence — duloxetine", source: "Caregiver message", confidence: 0.86, status: "suggested" },
  { id: "ag-003-3", patientId: "pat-003", label: "Chronic pain reassessment — tramadol efficacy", source: "Patient message", confidence: 0.83, status: "suggested" },
  { id: "ag-003-4", patientId: "pat-003", label: "Reschedule behavioral health follow-up", source: "Missed appointments", confidence: 0.89, status: "suggested" },
];

export const prepChecklists: PrepChecklistItem[] = [
  { id: "pc-001-1", patientId: "pat-001", label: "Verify A1c result in chart", completed: true, completedBy: "Jamie Torres, MA", completedAt: "2026-06-19T10:00:00Z" },
  { id: "pc-001-2", patientId: "pat-001", label: "Pull endocrinology consult note", completed: true, completedBy: "Jamie Torres, MA", completedAt: "2026-06-19T10:05:00Z" },
  { id: "pc-001-3", patientId: "pat-001", label: "Send pre-visit diabetes questionnaire", completed: false },
  { id: "pc-001-4", patientId: "pat-001", label: "Confirm ophthalmology referral status", completed: false },
  { id: "pc-002-1", patientId: "pat-002", label: "Follow up on pending BNP", completed: false },
  { id: "pc-002-2", patientId: "pat-002", label: "Review discharge summary", completed: true, completedBy: "Jamie Torres, MA", completedAt: "2026-06-18T14:00:00Z" },
  { id: "pc-002-3", patientId: "pat-002", label: "Obtain daily weight log from patient", completed: false },
  { id: "pc-003-1", patientId: "pat-003", label: "Administer PHQ-9 at check-in", completed: false },
  { id: "pc-003-2", patientId: "pat-003", label: "Contact BH clinic re: no-shows", completed: false },
  { id: "pc-003-3", patientId: "pat-003", label: "Review pain management consult note", completed: true, completedBy: "Jamie Torres, MA", completedAt: "2026-06-19T09:00:00Z" },
];

export const prepPackets: PrepPacket[] = [
  {
    patientId: "pat-001",
    keyDiagnoses: ["Type 2 Diabetes (E11.9)", "Essential Hypertension (I10)", "Hyperlipidemia (E78.5)"],
    recentLabs: labResults.filter((l) => l.patientId === "pat-001"),
    medications: ["Metformin 1000mg BID", "Glipizide 10mg daily", "Lisinopril 20mg daily", "Atorvastatin 40mg daily"],
    openReferrals: ["Endocrinology — Dr. Patel (follow-up overdue)", "Ophthalmology — diabetic eye exam (not scheduled)"],
    specialistNotes: ["Endocrinology 03/12/2026: Insulin recommended, patient declined", "No recent ophthalmology notes"],
    careGaps: ["A1c monitoring overdue", "Diabetic retinal exam overdue 6 months", "Endocrinology follow-up missed"],
    suggestedQuestionnaire: "Diabetes Self-Management Pre-Visit Questionnaire (8 items)",
    missingItems: ["Pre-visit diabetes questionnaire not completed", "Diabetic eye exam not scheduled"],
  },
  {
    patientId: "pat-002",
    keyDiagnoses: ["Heart Failure with Reduced EF (I50.20)", "Atrial Fibrillation (I48.91)", "CKD Stage 3 (N18.3)"],
    recentLabs: labResults.filter((l) => l.patientId === "pat-002"),
    medications: ["Furosemide 40mg daily", "Carvedilol 12.5mg BID", "Lisinopril 20mg daily", "Apixaban 5mg BID", "Atorvastatin 20mg daily"],
    openReferrals: ["Cardiology — Dr. Kim (GDMT optimization pending)"],
    specialistNotes: ["Cardiology 05/20/2026: GDMT incomplete — add MRA + SGLT2i"],
    careGaps: ["BNP result pending", "Discharge summary not acknowledged", "GDMT optimization incomplete"],
    suggestedQuestionnaire: "Heart Failure Symptom Tracker (daily weights, dyspnea scale)",
    missingItems: ["BNP result pending", "Daily weight log not received"],
  },
  {
    patientId: "pat-003",
    keyDiagnoses: ["Major Depressive Disorder (F33.1)", "Chronic Low Back Pain (M54.5)", "Generalized Anxiety (F41.1)"],
    recentLabs: [],
    medications: ["Duloxetine 60mg daily", "Tramadol 50mg TID PRN", "Cyclobenzaprine 10mg PRN"],
    openReferrals: ["Behavioral Health — weekly CBT (3 no-shows)", "Pain Management — Dr. Walsh (follow-up due)"],
    specialistNotes: ["Psychiatry 04/10/2026: Started duloxetine, referred to CBT", "Pain Management 05/01/2026: Avoid opioid escalation"],
    careGaps: ["PHQ-9 screening overdue 3 months", "BH follow-up missed x3", "Medication adherence concern"],
    suggestedQuestionnaire: "PHQ-9 + GAD-7 Pre-Visit Screening",
    missingItems: ["PHQ-9 not administered", "Depression screen overdue"],
  },
];

export function getEventsForPatient(patientId: string): ClinicalEvent[] {
  return clinicalEvents
    .filter((e) => e.patientId === patientId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getHiddenNote(patientId: string): HiddenNote | undefined {
  return hiddenNotes.find((n) => n.patientId === patientId);
}

export function getGuidelineNudge(patientId: string): GuidelineNudge | undefined {
  return guidelineNudges.find((n) => n.patientId === patientId);
}

export function getUnresolvedLoops(patientId: string): UnresolvedLoop[] {
  return unresolvedLoops.filter((l) => l.patientId === patientId);
}

export function getPrepAgenda(patientId: string): PrepAgendaItem[] {
  return prepAgendaItems.filter((a) => a.patientId === patientId);
}

export function getPrepChecklist(patientId: string): PrepChecklistItem[] {
  return prepChecklists.filter((c) => c.patientId === patientId);
}

export function getPrepPacket(patientId: string): PrepPacket | undefined {
  return prepPackets.find((p) => p.patientId === patientId);
}
