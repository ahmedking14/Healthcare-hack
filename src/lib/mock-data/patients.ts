import type { Patient } from "@/types";

export const patients: Patient[] = [
  {
    id: "pat-001",
    name: "Maria Santos",
    dob: "1968-03-14",
    sex: "F",
    mrn: "MRN-48291",
    primaryConditions: ["Type 2 Diabetes", "Hypertension", "Hyperlipidemia"],
    riskFlags: ["Uncontrolled A1c", "Overdue monitoring"],
  },
  {
    id: "pat-002",
    name: "James Whitfield",
    dob: "1955-11-02",
    sex: "M",
    mrn: "MRN-77304",
    primaryConditions: ["Heart Failure (HFrEF)", "Atrial Fibrillation", "CKD Stage 3"],
    riskFlags: ["Recent admission", "Pending BNP lab"],
  },
  {
    id: "pat-003",
    name: "Elena Park",
    dob: "1982-07-28",
    sex: "F",
    mrn: "MRN-55102",
    primaryConditions: ["Major Depressive Disorder", "Chronic Low Back Pain", "Generalized Anxiety"],
    riskFlags: ["Missed BH follow-up", "Caregiver concern flagged"],
    caregivers: ["David Park (spouse)"],
  },
];

export function getPatient(id: string): Patient | undefined {
  return patients.find((p) => p.id === id);
}
