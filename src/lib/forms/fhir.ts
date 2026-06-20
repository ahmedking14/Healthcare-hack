/**
 * Minimal FHIR R4 chart schema for the clinical action-automation demo.
 *
 * Only the resource types and elements actually consumed by the form-fill
 * mappings are modelled. Every fixture below is synthetic. Resource ids follow
 * the convention `<resourceType>/<id>` so that mapping `source_path` values can
 * point at an exact element, e.g. `Patient/pat-002.name[0].family`.
 */

export interface FhirReference {
  reference: string;
  display?: string;
}

export interface FhirCoding {
  system: string;
  code: string;
  display: string;
}

export interface FhirCodeableConcept {
  coding: FhirCoding[];
  text: string;
}

export interface FhirHumanName {
  family: string;
  given: string[];
  text: string;
}

export interface FhirAddress {
  line: string[];
  city: string;
  state: string;
  postalCode: string;
  country: string;
  text: string;
}

export interface FhirContactPoint {
  system: "phone" | "fax" | "email";
  value: string;
  use?: string;
}

export interface FhirIdentifier {
  system: string;
  value: string;
  type?: string;
}

export interface Patient {
  resourceType: "Patient";
  id: string;
  identifier: FhirIdentifier[];
  name: FhirHumanName[];
  gender: "male" | "female" | "other" | "unknown";
  birthDate: string; // ISO yyyy-mm-dd
  address: FhirAddress[];
  telecom: FhirContactPoint[];
}

export interface Condition {
  resourceType: "Condition";
  id: string;
  subject: FhirReference;
  code: FhirCodeableConcept;
  clinicalStatus: "active" | "resolved" | "remission";
  onsetDateTime?: string;
  recordedDate?: string;
  note?: string;
}

export interface MedicationRequest {
  resourceType: "MedicationRequest";
  id: string;
  subject: FhirReference;
  status: "active" | "stopped" | "on-hold";
  medicationCodeableConcept: FhirCodeableConcept;
  dosageInstruction: string;
  authoredOn: string;
  requester?: FhirReference;
}

export interface Observation {
  resourceType: "Observation";
  id: string;
  subject: FhirReference;
  code: FhirCodeableConcept;
  effectiveDateTime: string;
  valueQuantity?: { value: number; unit: string };
  valueString?: string;
  interpretation?: "normal" | "high" | "low" | "critical";
  referenceRange?: string;
  performer?: FhirReference;
}

export interface Encounter {
  resourceType: "Encounter";
  id: string;
  subject: FhirReference;
  class: "AMB" | "IMP" | "EMER"; // ambulatory / inpatient / emergency
  type: FhirCodeableConcept;
  period: { start: string; end?: string };
  reasonCode: FhirCodeableConcept;
  participant?: FhirReference;
  location?: string;
}

export interface Practitioner {
  resourceType: "Practitioner";
  id: string;
  identifier: FhirIdentifier[];
  name: FhirHumanName[];
  qualification: string;
  address: FhirAddress[];
  telecom: FhirContactPoint[];
}

export interface ChartBundle {
  patients: Patient[];
  conditions: Condition[];
  medicationRequests: MedicationRequest[];
  observations: Observation[];
  encounters: Encounter[];
  practitioners: Practitioner[];
}

// ---------------------------------------------------------------------------
// Practitioner (the demo persona: Dr. Sarah Chen, family physician)
// ---------------------------------------------------------------------------

const drChen: Practitioner = {
  resourceType: "Practitioner",
  id: "prac-chen",
  identifier: [
    { system: "https://www.cpso.on.ca", value: "84213", type: "CPSO" },
    { system: "https://www.ontariohealth.ca/billing", value: "012345", type: "OHIP-billing" },
  ],
  name: [{ family: "Chen", given: ["Sarah"], text: "Dr. Sarah Chen" }],
  qualification: "MD, CCFP — Family Medicine",
  address: [
    {
      line: ["218 Dundas Street West, Suite 400"],
      city: "Toronto",
      state: "ON",
      postalCode: "M5T 1G8",
      country: "Canada",
      text: "218 Dundas Street West, Suite 400, Toronto, ON M5T 1G8",
    },
  ],
  telecom: [
    { system: "phone", value: "416-555-0142" },
    { system: "fax", value: "416-555-0143" },
  ],
};

// ---------------------------------------------------------------------------
// Patient pat-002 — James Whitfield (heart failure, the primary demo chart)
// ---------------------------------------------------------------------------

const jamesWhitfield: Patient = {
  resourceType: "Patient",
  id: "pat-002",
  identifier: [
    { system: "https://fhir.infoway-inforoute.ca/NamingSystem/ca-on-patient-hcn", value: "5274 819 663 KH", type: "ON-HCN" },
    { system: "urn:mrn", value: "MRN-77304", type: "MRN" },
    { system: "https://sin.canada.ca", value: "564 731 928", type: "SIN" },
  ],
  name: [{ family: "Whitfield", given: ["James", "Robert"], text: "James Robert Whitfield" }],
  gender: "male",
  birthDate: "1955-11-02",
  address: [
    {
      line: ["47 Maplewood Crescent"],
      city: "Scarborough",
      state: "ON",
      postalCode: "M1K 2R8",
      country: "Canada",
      text: "47 Maplewood Crescent, Scarborough, ON M1K 2R8",
    },
  ],
  telecom: [{ system: "phone", value: "416-555-0987", use: "home" }],
};

const jamesConditions: Condition[] = [
  {
    resourceType: "Condition",
    id: "cond-002-hf",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    code: {
      coding: [{ system: "http://hl7.org/fhir/sid/icd-10-ca", code: "I50.22", display: "Chronic systolic (congestive) heart failure" }],
      text: "Heart failure with reduced ejection fraction (HFrEF), LVEF 30%",
    },
    clinicalStatus: "active",
    onsetDateTime: "2021-06-01",
    recordedDate: "2021-06-14",
    note: "NYHA Class III. LVEF 30% on echo 2026-05-20.",
  },
  {
    resourceType: "Condition",
    id: "cond-002-af",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    code: {
      coding: [{ system: "http://hl7.org/fhir/sid/icd-10-ca", code: "I48.91", display: "Unspecified atrial fibrillation" }],
      text: "Atrial fibrillation",
    },
    clinicalStatus: "active",
    onsetDateTime: "2020-02-10",
    recordedDate: "2020-02-10",
  },
  {
    resourceType: "Condition",
    id: "cond-002-ckd",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    code: {
      coding: [{ system: "http://hl7.org/fhir/sid/icd-10-ca", code: "N18.3", display: "Chronic kidney disease, stage 3" }],
      text: "CKD Stage 3 (eGFR 42)",
    },
    clinicalStatus: "active",
    onsetDateTime: "2022-09-01",
    recordedDate: "2022-09-12",
  },
  {
    resourceType: "Condition",
    id: "cond-002-lumbar",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    code: {
      coding: [{ system: "http://hl7.org/fhir/sid/icd-10-ca", code: "S33.5", display: "Sprain of ligaments of lumbar spine" }],
      text: "Work-related lumbar strain (lifting injury at workplace 2026-05-28)",
    },
    clinicalStatus: "active",
    onsetDateTime: "2026-05-28",
    recordedDate: "2026-05-30",
    note: "Injured lower back lifting boxes during part-time facilities shift. WSIB claim opened.",
  },
];

const jamesMeds: MedicationRequest[] = [
  {
    resourceType: "MedicationRequest",
    id: "med-002-furosemide",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    status: "active",
    medicationCodeableConcept: {
      coding: [{ system: "http://snomed.info/sct", code: "387475002", display: "Furosemide" }],
      text: "Furosemide 40 mg",
    },
    dosageInstruction: "40 mg PO twice daily",
    authoredOn: "2026-05-31",
    requester: { reference: "Practitioner/prac-chen", display: "Dr. Sarah Chen" },
  },
  {
    resourceType: "MedicationRequest",
    id: "med-002-entresto",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    status: "active",
    medicationCodeableConcept: {
      coding: [{ system: "http://snomed.info/sct", code: "1162058005", display: "Sacubitril/valsartan" }],
      text: "Sacubitril/valsartan (Entresto) 49/51 mg",
    },
    dosageInstruction: "49/51 mg PO twice daily",
    authoredOn: "2026-05-31",
    requester: { reference: "Practitioner/prac-chen", display: "Dr. Sarah Chen" },
  },
  {
    resourceType: "MedicationRequest",
    id: "med-002-metoprolol",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    status: "active",
    medicationCodeableConcept: {
      coding: [{ system: "http://snomed.info/sct", code: "372826007", display: "Metoprolol" }],
      text: "Metoprolol succinate 50 mg",
    },
    dosageInstruction: "50 mg PO once daily",
    authoredOn: "2026-04-02",
    requester: { reference: "Practitioner/prac-chen", display: "Dr. Sarah Chen" },
  },
  {
    resourceType: "MedicationRequest",
    id: "med-002-spironolactone",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    status: "active",
    medicationCodeableConcept: {
      coding: [{ system: "http://snomed.info/sct", code: "387078006", display: "Spironolactone" }],
      text: "Spironolactone 25 mg",
    },
    dosageInstruction: "25 mg PO once daily",
    authoredOn: "2026-04-02",
    requester: { reference: "Practitioner/prac-chen", display: "Dr. Sarah Chen" },
  },
  {
    resourceType: "MedicationRequest",
    id: "med-002-apixaban",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    status: "active",
    medicationCodeableConcept: {
      coding: [{ system: "http://snomed.info/sct", code: "1037045009", display: "Apixaban" }],
      text: "Apixaban 5 mg",
    },
    dosageInstruction: "5 mg PO twice daily",
    authoredOn: "2026-03-15",
    requester: { reference: "Practitioner/prac-chen", display: "Dr. Sarah Chen" },
  },
  {
    resourceType: "MedicationRequest",
    id: "med-002-empagliflozin",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    status: "active",
    medicationCodeableConcept: {
      coding: [{ system: "http://snomed.info/sct", code: "703894008", display: "Empagliflozin" }],
      text: "Empagliflozin 10 mg",
    },
    dosageInstruction: "10 mg PO once daily",
    authoredOn: "2026-05-31",
    requester: { reference: "Practitioner/prac-chen", display: "Dr. Sarah Chen" },
  },
];

const jamesObservations: Observation[] = [
  {
    resourceType: "Observation",
    id: "obs-002-ntprobnp",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    code: {
      coding: [{ system: "http://loinc.org", code: "33762-6", display: "NT-proBNP" }],
      text: "NT-proBNP",
    },
    effectiveDateTime: "2026-06-08",
    valueQuantity: { value: 4820, unit: "pg/mL" },
    interpretation: "critical",
    referenceRange: "< 450 pg/mL (age-adjusted)",
    performer: { reference: "Organization/olis-lifelabs", display: "LifeLabs (OLIS)" },
  },
  {
    resourceType: "Observation",
    id: "obs-002-egfr",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    code: {
      coding: [{ system: "http://loinc.org", code: "62238-1", display: "eGFR (CKD-EPI)" }],
      text: "eGFR",
    },
    effectiveDateTime: "2026-06-08",
    valueQuantity: { value: 42, unit: "mL/min/1.73m2" },
    interpretation: "low",
    referenceRange: "> 60 mL/min/1.73m2",
    performer: { reference: "Organization/olis-lifelabs", display: "LifeLabs (OLIS)" },
  },
  {
    resourceType: "Observation",
    id: "obs-002-potassium",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    code: {
      coding: [{ system: "http://loinc.org", code: "2823-3", display: "Potassium [Moles/volume] in Serum" }],
      text: "Potassium",
    },
    effectiveDateTime: "2026-06-08",
    valueQuantity: { value: 5.3, unit: "mmol/L" },
    interpretation: "high",
    referenceRange: "3.5 - 5.0 mmol/L",
    performer: { reference: "Organization/olis-lifelabs", display: "LifeLabs (OLIS)" },
  },
  {
    resourceType: "Observation",
    id: "obs-002-lvef",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    code: {
      coding: [{ system: "http://loinc.org", code: "10230-1", display: "Left ventricular ejection fraction" }],
      text: "LVEF (echocardiogram)",
    },
    effectiveDateTime: "2026-05-20",
    valueQuantity: { value: 30, unit: "%" },
    interpretation: "low",
    referenceRange: "55 - 70 %",
    performer: { reference: "Practitioner/prac-cardio", display: "Dr. A. Okafor, Cardiology" },
  },
  {
    resourceType: "Observation",
    id: "obs-002-bp",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    code: {
      coding: [{ system: "http://loinc.org", code: "85354-9", display: "Blood pressure panel" }],
      text: "Blood pressure",
    },
    effectiveDateTime: "2026-06-15",
    valueString: "104/68 mmHg",
    interpretation: "normal",
    performer: { reference: "Practitioner/prac-chen", display: "Dr. Sarah Chen" },
  },
  {
    resourceType: "Observation",
    id: "obs-002-weight",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    code: {
      coding: [{ system: "http://loinc.org", code: "29463-7", display: "Body weight" }],
      text: "Body weight",
    },
    effectiveDateTime: "2026-06-15",
    valueQuantity: { value: 88.4, unit: "kg" },
    interpretation: "normal",
    performer: { reference: "Practitioner/prac-chen", display: "Dr. Sarah Chen" },
  },
];

const jamesEncounters: Encounter[] = [
  {
    resourceType: "Encounter",
    id: "enc-002-admit",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    class: "IMP",
    type: {
      coding: [{ system: "http://snomed.info/sct", code: "32485007", display: "Hospital admission" }],
      text: "Inpatient admission — decompensated heart failure",
    },
    period: { start: "2026-06-02", end: "2026-06-07" },
    reasonCode: {
      coding: [{ system: "http://hl7.org/fhir/sid/icd-10-ca", code: "I50.22", display: "Acute on chronic systolic heart failure" }],
      text: "Acute decompensated heart failure with volume overload",
    },
    participant: { reference: "Practitioner/prac-cardio", display: "Dr. A. Okafor, Cardiology" },
    location: "Scarborough Health Network — General Hospital",
  },
  {
    resourceType: "Encounter",
    id: "enc-002-followup",
    subject: { reference: "Patient/pat-002", display: "James Whitfield" },
    class: "AMB",
    type: {
      coding: [{ system: "http://snomed.info/sct", code: "390906007", display: "Follow-up encounter" }],
      text: "Post-discharge primary care follow-up",
    },
    period: { start: "2026-06-15T09:30:00-04:00" },
    reasonCode: {
      coding: [{ system: "http://snomed.info/sct", code: "84114007", display: "Heart failure" }],
      text: "HF follow-up + disability/work forms review",
    },
    participant: { reference: "Practitioner/prac-chen", display: "Dr. Sarah Chen" },
    location: "Dundas West Family Health Team",
  },
];

// ---------------------------------------------------------------------------
// Patient pat-001 — Maria Santos (secondary chart, lighter detail)
// ---------------------------------------------------------------------------

const mariaSantos: Patient = {
  resourceType: "Patient",
  id: "pat-001",
  identifier: [
    { system: "https://fhir.infoway-inforoute.ca/NamingSystem/ca-on-patient-hcn", value: "1928 477 305 RF", type: "ON-HCN" },
    { system: "urn:mrn", value: "MRN-48291", type: "MRN" },
  ],
  name: [{ family: "Santos", given: ["Maria"], text: "Maria Santos" }],
  gender: "female",
  birthDate: "1968-03-14",
  address: [
    {
      line: ["12 Birchcliff Avenue"],
      city: "Toronto",
      state: "ON",
      postalCode: "M4C 3K9",
      country: "Canada",
      text: "12 Birchcliff Avenue, Toronto, ON M4C 3K9",
    },
  ],
  telecom: [{ system: "phone", value: "647-555-0210", use: "mobile" }],
};

const mariaConditions: Condition[] = [
  {
    resourceType: "Condition",
    id: "cond-001-dm",
    subject: { reference: "Patient/pat-001", display: "Maria Santos" },
    code: {
      coding: [{ system: "http://hl7.org/fhir/sid/icd-10-ca", code: "E11.9", display: "Type 2 diabetes mellitus" }],
      text: "Type 2 Diabetes (A1c 9.1%)",
    },
    clinicalStatus: "active",
    onsetDateTime: "2015-01-01",
    recordedDate: "2015-03-20",
  },
];

const mariaObservations: Observation[] = [
  {
    resourceType: "Observation",
    id: "obs-001-a1c",
    subject: { reference: "Patient/pat-001", display: "Maria Santos" },
    code: {
      coding: [{ system: "http://loinc.org", code: "4548-4", display: "Hemoglobin A1c" }],
      text: "Hemoglobin A1c",
    },
    effectiveDateTime: "2026-06-10",
    valueQuantity: { value: 9.1, unit: "%" },
    interpretation: "high",
    referenceRange: "< 7.0 %",
    performer: { reference: "Organization/olis-lifelabs", display: "LifeLabs (OLIS)" },
  },
];

const cardiologist: Practitioner = {
  resourceType: "Practitioner",
  id: "prac-cardio",
  identifier: [{ system: "https://www.cpso.on.ca", value: "71190", type: "CPSO" }],
  name: [{ family: "Okafor", given: ["Adeola"], text: "Dr. Adeola Okafor" }],
  qualification: "MD, FRCPC — Cardiology",
  address: [
    {
      line: ["3030 Lawrence Avenue East, Cardiology Clinic"],
      city: "Scarborough",
      state: "ON",
      postalCode: "M1P 2T7",
      country: "Canada",
      text: "3030 Lawrence Avenue East, Scarborough, ON M1P 2T7",
    },
  ],
  telecom: [
    { system: "phone", value: "416-555-0455" },
    { system: "fax", value: "416-555-0456" },
  ],
};

export const chartBundle: ChartBundle = {
  patients: [jamesWhitfield, mariaSantos],
  conditions: [...jamesConditions, ...mariaConditions],
  medicationRequests: [...jamesMeds],
  observations: [...jamesObservations, ...mariaObservations],
  encounters: [...jamesEncounters],
  practitioners: [drChen, cardiologist],
};

// ---------------------------------------------------------------------------
// source_path resolver — walks the bundle for traceability checks.
// Supports paths like: Patient/pat-002.name[0].family
//                      Observation/obs-002-ntprobnp.valueQuantity.value
// ---------------------------------------------------------------------------

export function resolveSourcePath(path: string): unknown {
  const slash = path.indexOf("/");
  if (slash === -1) return undefined;
  const resourceType = path.slice(0, slash);
  const rest = path.slice(slash + 1);
  const dot = rest.indexOf(".");
  const id = dot === -1 ? rest : rest.slice(0, dot);
  const elementPath = dot === -1 ? "" : rest.slice(dot + 1);

  const collections: Record<string, { id: string }[]> = {
    Patient: chartBundle.patients,
    Condition: chartBundle.conditions,
    MedicationRequest: chartBundle.medicationRequests,
    Observation: chartBundle.observations,
    Encounter: chartBundle.encounters,
    Practitioner: chartBundle.practitioners,
  };

  const resource = collections[resourceType]?.find((r) => r.id === id);
  if (!resource) return undefined;
  if (!elementPath) return resource;

  let current: unknown = resource;
  for (const segment of elementPath.split(".")) {
    const match = segment.match(/^([^[]+)(?:\[(\d+)\])?$/);
    if (!match || current == null || typeof current !== "object") return undefined;
    const [, key, index] = match;
    current = (current as Record<string, unknown>)[key];
    if (index !== undefined) {
      if (!Array.isArray(current)) return undefined;
      current = current[Number(index)];
    }
  }
  return current;
}
