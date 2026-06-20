/**
 * Unstructured clinical sources for the demo. Each carries stable span ids so a
 * form mapping can cite a precise span as its `source_path`, e.g.
 *   `Transcript/visit-2026-06-15#t12`
 *   `DocumentReference/hrm-discharge-2026-06-07#d4`
 *   `DiagnosticReport/olis-2026-06-08#l2`
 * All content is synthetic.
 */

export interface TranscriptSpan {
  id: string;
  speaker: "Dr. Chen" | "James Whitfield" | "MA (Nurse Bola)";
  text: string;
}

export interface VisitTranscript {
  id: string;
  encounter: string; // Encounter/<id>
  date: string;
  patient: string;
  participants: string[];
  spans: TranscriptSpan[];
}

export const visitTranscript: VisitTranscript = {
  id: "visit-2026-06-15",
  encounter: "Encounter/enc-002-followup",
  date: "2026-06-15",
  patient: "Patient/pat-002",
  participants: ["Dr. Sarah Chen (Family Physician)", "James Whitfield (Patient)", "Nurse Bola (MA)"],
  spans: [
    { id: "t1", speaker: "MA (Nurse Bola)", text: "James is here for his post-discharge follow-up. BP today is 104 over 68, weight 88.4 kilograms, down two kilos since discharge." },
    { id: "t2", speaker: "Dr. Chen", text: "Good to see you home, James. How has the breathing been since you left the hospital on the 7th?" },
    { id: "t3", speaker: "James Whitfield", text: "Better than when I went in, but I still get winded. I can't walk more than about 50 metres on the flat before I have to stop and catch my breath." },
    { id: "t4", speaker: "James Whitfield", text: "Stairs are the worst. I get to about the fourth or fifth step and my chest feels tight and I'm gasping. I've started sleeping on two pillows again." },
    { id: "t5", speaker: "Dr. Chen", text: "That shortness of breath on minimal exertion fits your NYHA Class III heart failure. Your NT-proBNP came back at 4820, which is very elevated, and your ejection fraction was 30 percent on the echo." },
    { id: "t6", speaker: "James Whitfield", text: "The back is still bad too. I hurt it lifting boxes on my facilities shift at the end of May. Bending and lifting anything over about 5 kilos sets it off." },
    { id: "t7", speaker: "Dr. Chen", text: "Right, the WSIB claim. For your return-to-work form I'll note you can do modified, mostly seated duties — no lifting over 5 kilograms, no repetitive bending, and limited walking. We should re-assess in about two weeks." },
    { id: "t8", speaker: "James Whitfield", text: "My daughter helps me with groceries and dressing on the bad days. I can't manage the walk to the bus anymore." },
    { id: "t9", speaker: "Dr. Chen", text: "I'm going to refer you back to Dr. Okafor in cardiology for device-therapy assessment given the EF of 30 percent, and I'll complete the Disability Tax Credit certificate for the walking limitation. We'll continue the Entresto, furosemide, spironolactone, metoprolol, empagliflozin and apixaban." },
    { id: "t10", speaker: "Dr. Chen", text: "Your potassium was 5.3, just above range, and your kidney function eGFR is 42, so we'll recheck bloods in one week before adjusting the spironolactone." },
    { id: "t11", speaker: "James Whitfield", text: "Thanks doctor. The walking really has been limited for over a year now, ever since the heart failure got worse." },
    { id: "t12", speaker: "Dr. Chen", text: "Understood — I'll mark the walking impairment as present and prolonged, beginning 2021 when your HFrEF was diagnosed. Next appointment in two weeks." },
  ],
};

export interface DocumentSpan {
  id: string;
  label: string;
  text: string;
}

export interface ClinicalDocument {
  id: string;
  kind: string;
  source: string;
  date: string;
  patient: string;
  spans: DocumentSpan[];
}

export const olisLabReport: ClinicalDocument = {
  id: "olis-2026-06-08",
  kind: "OLIS Laboratory Report",
  source: "Ontario Laboratories Information System (OLIS) — LifeLabs",
  date: "2026-06-08",
  patient: "Patient/pat-002",
  spans: [
    { id: "l0", label: "Header", text: "OLIS RESULT REPORT — Whitfield, James R. | HCN 5274 819 663 KH | DOB 1955-11-02 | Collected 2026-06-08 07:42 | Ordering: Dr. S. Chen (CPSO 84213)" },
    { id: "l1", label: "NT-proBNP", text: "NT-proBNP: 4820 pg/mL  [H][CRITICAL]  Ref < 450 pg/mL (age-adjusted). Markedly elevated — consistent with decompensated heart failure." },
    { id: "l2", label: "eGFR", text: "eGFR (CKD-EPI): 42 mL/min/1.73m2  [L]  Ref > 60. Consistent with CKD stage 3." },
    { id: "l3", label: "Potassium", text: "Potassium: 5.3 mmol/L  [H]  Ref 3.5-5.0. Mild hyperkalemia — monitor with MRA therapy." },
    { id: "l4", label: "Creatinine", text: "Creatinine: 158 umol/L  [H]  Ref 62-115." },
    { id: "l5", label: "Sodium", text: "Sodium: 137 mmol/L  Ref 135-145. Within range." },
    { id: "l6", label: "Hemoglobin", text: "Hemoglobin: 121 g/L  [L]  Ref 135-175. Mild anemia." },
  ],
};

export const hrmDischargeLetter: ClinicalDocument = {
  id: "hrm-discharge-2026-06-07",
  kind: "HRM Discharge Summary",
  source: "Health Report Manager (HRM) — Scarborough Health Network",
  date: "2026-06-07",
  patient: "Patient/pat-002",
  spans: [
    { id: "d0", label: "Header", text: "DISCHARGE SUMMARY — Scarborough Health Network, General Hospital. Patient: Whitfield, James Robert. MRN 77304. Admitted 2026-06-02, Discharged 2026-06-07. Most Responsible Physician: Dr. A. Okafor, Cardiology." },
    { id: "d1", label: "Reason for admission", text: "Admitted via Emergency with acute decompensated heart failure: progressive dyspnea, orthopnea, 4 kg weight gain and bilateral pitting edema." },
    { id: "d2", label: "Diagnosis", text: "Most responsible diagnosis: Acute on chronic systolic heart failure (HFrEF, LVEF 30%). Secondary: atrial fibrillation, CKD stage 3." },
    { id: "d3", label: "Course in hospital", text: "Diuresed with IV furosemide with good response, net negative 4.2 L. Sacubitril/valsartan and empagliflozin initiated. Telemetry showed rate-controlled AF." },
    { id: "d4", label: "Discharge medications", text: "Discharge meds: furosemide 40 mg BID, sacubitril/valsartan 49/51 mg BID, metoprolol succinate 50 mg daily, spironolactone 25 mg daily, empagliflozin 10 mg daily, apixaban 5 mg BID." },
    { id: "d5", label: "Functional status", text: "At discharge: NYHA Class III. Ambulates short distances with dyspnea, limited to approximately 50 m on the flat. Recommend cardiac function clinic follow-up and family physician review within 7 days." },
    { id: "d6", label: "Follow-up", text: "Follow-up: Cardiac Function Clinic in 2 weeks; consider ICD/CRT assessment given persistent LVEF <= 35%." },
  ],
};

export function getTranscriptSpan(spanRef: string): string | undefined {
  // spanRef like Transcript/visit-2026-06-15#t12
  const [, frag] = spanRef.split("#");
  if (!frag) return undefined;
  return visitTranscript.spans.find((s) => s.id === frag)?.text;
}
