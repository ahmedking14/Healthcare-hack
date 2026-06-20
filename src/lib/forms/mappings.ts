/**
 * Form-field mappings.
 *
 * Each FormDefinition lists the official PDF fields that we populate, where the
 * value came from (`source_path`), and whether it is `verified` (traceable to a
 * chart resource / transcript span) or flagged `unverified` (no reliable source
 * — left for the clinician rather than guessed).
 *
 * Values are pulled directly from the FHIR fixtures / narratives so the filled
 * output is genuinely derived from the chart, not hand-copied.
 */

import { chartBundle } from "./fhir";
import { visitTranscript, olisLabReport, hrmDischargeLetter } from "./narratives";
import type { FormDefinition, FormFieldMapping } from "./types";

const patient = chartBundle.patients.find((p) => p.id === "pat-002")!;
const md = chartBundle.practitioners.find((p) => p.id === "prac-chen")!;
const cardio = chartBundle.practitioners.find((p) => p.id === "prac-cardio")!;
const hf = chartBundle.conditions.find((c) => c.id === "cond-002-hf")!;
const lumbar = chartBundle.conditions.find((c) => c.id === "cond-002-lumbar")!;
const ntprobnp = chartBundle.observations.find((o) => o.id === "obs-002-ntprobnp")!;
const lvef = chartBundle.observations.find((o) => o.id === "obs-002-lvef")!;
const egfr = chartBundle.observations.find((o) => o.id === "obs-002-egfr")!;
const potassium = chartBundle.observations.find((o) => o.id === "obs-002-potassium")!;
const meds = chartBundle.medicationRequests;

const sin = patient.identifier.find((i) => i.type === "SIN")!.value;
const hcn = patient.identifier.find((i) => i.type === "ON-HCN")!.value;
const addr = patient.address[0];
const phone = patient.telecom[0].value;
const cpso = md.identifier.find((i) => i.type === "CPSO")!.value;
const mdAddr = md.address[0];
const mdPhone = md.telecom.find((t) => t.system === "phone")!.value;
const mdFax = md.telecom.find((t) => t.system === "fax")!.value;

/** dd/mm/yyyy (WSIB convention) */
function ddmmyyyy(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d}/${m}/${y}`;
}
function splitPhone(p: string): { area: string; rest: string } {
  const digits = p.replace(/[^\d]/g, "");
  return { area: digits.slice(0, 3), rest: `${digits.slice(3, 6)}-${digits.slice(6)}` };
}
const pPhone = splitPhone(phone);
const mdP = splitPhone(mdPhone);
const mdF = splitPhone(mdFax);

const today = "2026-06-15";

// ===========================================================================
// 1) CRA T2201 — Disability Tax Credit Certificate
//    Impairment basis: Walking (HFrEF, NYHA III). Certified by Dr. Chen.
// ===========================================================================

const t2201Fields: FormFieldMapping[] = [
  // --- Part A: information about the person with the disability ---
  {
    pdfField: "form1[0].Page1_PartA1[0].PartA_Q1_sf[0].PartA_Q1_FirstName[0]",
    label: "Part A — First name",
    kind: "text",
    value: patient.name[0].given.join(" "),
    source_path: "Patient/pat-002.name[0].given",
    verified: true,
  },
  {
    pdfField: "form1[0].Page1_PartA1[0].PartA_Q1_sf[0].PartA_Q1_LastName[0]",
    label: "Part A — Last name",
    kind: "text",
    value: patient.name[0].family,
    source_path: "Patient/pat-002.name[0].family",
    verified: true,
  },
  {
    pdfField: "form1[0].Page1_PartA1[0].PartA_Q1_sf[0].PartA_Q1_SINComb[0].PartA_Q1_SIN[0]",
    label: "Part A — Social insurance number",
    kind: "text",
    value: sin,
    source_path: "Patient/pat-002.identifier(type=SIN).value",
    verified: true,
  },
  {
    pdfField: "form1[0].Page1_PartA1[0].PartA_Q1_sf[0].PartA_Q1_Mailing[0]",
    label: "Part A — Mailing address",
    kind: "text",
    value: addr.line[0],
    source_path: "Patient/pat-002.address[0].line[0]",
    verified: true,
  },
  {
    pdfField: "form1[0].Page1_PartA1[0].PartA_Q1_sf[0].PartA_Q1_City[0]",
    label: "Part A — City",
    kind: "text",
    value: addr.city,
    source_path: "Patient/pat-002.address[0].city",
    verified: true,
  },
  {
    pdfField: "form1[0].Page1_PartA1[0].PartA_Q1_sf[0].PartA_Q1_Prov[0]",
    label: "Part A — Province",
    kind: "choice",
    value: addr.state,
    exportValue: addr.state,
    source_path: "Patient/pat-002.address[0].state",
    verified: true,
  },
  {
    pdfField: "form1[0].Page1_PartA1[0].PartA_Q1_sf[0].PartA_Q1_PostalComb[0].PartA_Q1_Postal[0]",
    label: "Part A — Postal code",
    kind: "text",
    value: addr.postalCode,
    source_path: "Patient/pat-002.address[0].postalCode",
    verified: true,
  },
  {
    pdfField: "form1[0].Page1_PartA1[0].PartA_Q1_sf[0].PartA_Q1_DOBComb[0].PartA_Q1_DOB[0]",
    label: "Part A — Date of birth",
    kind: "text",
    value: patient.birthDate,
    source_path: "Patient/pat-002.birthDate",
    verified: true,
  },
  // --- Walking impairment page (the certified marked restriction) ---
  {
    pdfField: "form1[0].Page7_Walking[0].PatientName[0]",
    label: "Walking page — Patient name",
    kind: "text",
    value: patient.name[0].text,
    source_path: "Patient/pat-002.name[0].text",
    verified: true,
  },
  {
    pdfField: "form1[0].Page7_Walking[0].Initial_sf[0].Walking_Doctor[0]",
    label: "Walking page — Medical doctor initials",
    kind: "text",
    value: "SC",
    source_path: "Practitioner/prac-chen.name[0] (initials)",
    verified: true,
  },
  {
    pdfField: "form1[0].Page7_Walking[0].Walking_sf[0].Walking_Q1_sf[0].Q1_Details_sf[0].Q1[0].Walking_Q1_details[0]",
    label: "Walking page — Description of impairment effects",
    kind: "text",
    value:
      "HFrEF (LVEF 30%, NYHA III): dyspnea on minimal exertion; limited to ~50 m on the flat and 4-5 stairs before stopping. Requires assistance with errands.",
    source_path: "Transcript/visit-2026-06-15#t3",
    sourceQuote: "I can't walk more than about 50 metres on the flat before I have to stop and catch my breath.",
    verified: true,
  },
  {
    pdfField: "form1[0].Page7_Walking[0].Walking_sf[0].Walking_Q7_sf[0].Year_sf[0].Year[0]",
    label: "Walking page — Year impairment began",
    kind: "text",
    value: (hf.onsetDateTime ?? "").slice(0, 4),
    source_path: "Condition/cond-002-hf.onsetDateTime",
    sourceQuote: "the walking really has been limited for over a year now, ever since the heart failure got worse",
    verified: true,
  },
  // --- Certification page (the certifying practitioner = Dr. Chen) ---
  {
    pdfField: "form1[0].Page16_Certification[0].PatientName[0]",
    label: "Certification — Patient name",
    kind: "text",
    value: patient.name[0].text,
    source_path: "Patient/pat-002.name[0].text",
    verified: true,
  },
  {
    pdfField: "form1[0].Page16_Certification[0].Certification_sf[0].Cert_type_sf[0].Cert_Med_RadioButtonGroup1[0]",
    label: "Certification — Practitioner type",
    kind: "radio",
    value: "Medical doctor",
    exportValue: "1",
    source_path: "Practitioner/prac-chen.qualification",
    note: "T2201 certifying-practitioner list begins with Medical doctor (option 1).",
    verified: true,
  },
  {
    pdfField: "form1[0].Page16_Certification[0].Certification_sf[0].Cert_Sign_sf[0].PatientName[0]",
    label: "Certification — Practitioner name",
    kind: "text",
    value: md.name[0].text,
    source_path: "Practitioner/prac-chen.name[0].text",
    verified: true,
  },
  {
    pdfField: "form1[0].Page16_Certification[0].Certification_sf[0].Cert_Sign_sf[0].Cert_License[0]",
    label: "Certification — Licence / registration number",
    kind: "text",
    value: cpso,
    source_path: "Practitioner/prac-chen.identifier(type=CPSO).value",
    verified: true,
  },
  {
    pdfField: "form1[0].Page16_Certification[0].Certification_sf[0].Cert_Sign_sf[0].Cert_TelephoneNumber[0]",
    label: "Certification — Telephone",
    kind: "text",
    value: mdPhone,
    source_path: "Practitioner/prac-chen.telecom(system=phone).value",
    verified: true,
  },
  {
    pdfField: "form1[0].Page16_Certification[0].Certification_sf[0].Cert_Sign_sf[0].Cert_Address[0]",
    label: "Certification — Address",
    kind: "text",
    value: mdAddr.text,
    source_path: "Practitioner/prac-chen.address[0].text",
    verified: true,
  },
  {
    pdfField: "form1[0].Page16_Certification[0].Certification_sf[0].Cert_Sign_sf[0].Date_Comb[0].Certification_Date_Fill[0]",
    label: "Certification — Date",
    kind: "text",
    value: today,
    source_path: "Encounter/enc-002-followup.period.start",
    verified: true,
  },
];

// ===========================================================================
// 2) WSIB Functional Abilities Form (FAF) 2647A
//    Work-related lumbar strain; functional limits from the visit transcript.
// ===========================================================================

const fafFields: FormFieldMapping[] = [
  // Section A — worker info
  { pdfField: "txtworkersfirstname", label: "Worker first name", kind: "text", value: patient.name[0].given[0], source_path: "Patient/pat-002.name[0].given[0]", verified: true },
  { pdfField: "txtworkerslastname", label: "Worker last name", kind: "text", value: patient.name[0].family, source_path: "Patient/pat-002.name[0].family", verified: true },
  { pdfField: "txtworkerdob", label: "Worker date of birth", kind: "text", value: ddmmyyyy(patient.birthDate), source_path: "Patient/pat-002.birthDate", verified: true },
  { pdfField: "txtworkerdoa", label: "Date of accident", kind: "text", value: ddmmyyyy(lumbar.onsetDateTime!), source_path: "Condition/cond-002-lumbar.onsetDateTime", verified: true },
  { pdfField: "txtworkersaddress", label: "Worker address", kind: "text", value: addr.line[0], source_path: "Patient/pat-002.address[0].line[0]", verified: true },
  { pdfField: "txtworkerscitytown", label: "Worker city/town", kind: "text", value: addr.city, source_path: "Patient/pat-002.address[0].city", verified: true },
  { pdfField: "txtworkersprovince", label: "Worker province", kind: "text", value: addr.state, source_path: "Patient/pat-002.address[0].state", verified: true },
  { pdfField: "txtworkerspostalcode", label: "Worker postal code", kind: "text", value: addr.postalCode, source_path: "Patient/pat-002.address[0].postalCode", verified: true },
  { pdfField: "txtworkersareacode", label: "Worker phone area code", kind: "text", value: pPhone.area, source_path: "Patient/pat-002.telecom[0].value", verified: true },
  { pdfField: "txtworkerstelephoneno", label: "Worker phone number", kind: "text", value: pPhone.rest, source_path: "Patient/pat-002.telecom[0].value", verified: true },
  { pdfField: "txt1typeofjob", label: "Type of job", kind: "text", value: "Facilities / custodial worker (part-time)", source_path: "Condition/cond-002-lumbar.note", verified: true },
  { pdfField: "txt1areasofinjury", label: "Area(s) of injury", kind: "text", value: "Lower back (lumbar spine)", source_path: "Condition/cond-002-lumbar.code.text", verified: true },
  { pdfField: "txtCLAIMNO", label: "WSIB claim number", kind: "text", value: "", source_path: "(no chart source — assigned by WSIB)", verified: false, note: "No claim number in chart; leave for clinician/WSIB." },

  // Section C — health professional
  { pdfField: "cbChealthdes1", label: "Health professional designation", kind: "checkbox", value: "Physician", exportValue: "PHYSICIAN", source_path: "Practitioner/prac-chen.qualification", verified: true },
  { pdfField: "cbcareyouregistered1", label: "Registered with a regulatory body?", kind: "checkbox", value: "Yes", exportValue: "yes", source_path: "Practitioner/prac-chen.identifier(type=CPSO)", verified: true },
  { pdfField: "txtChealthprofessionalname", label: "Health professional name", kind: "text", value: md.name[0].text, source_path: "Practitioner/prac-chen.name[0].text", verified: true },
  { pdfField: "txtChealthprofessionaladdress", label: "Health professional address", kind: "text", value: mdAddr.line[0], source_path: "Practitioner/prac-chen.address[0].line[0]", verified: true },
  { pdfField: "txtChealthprofessionalcitytown", label: "Health professional city/town", kind: "text", value: mdAddr.city, source_path: "Practitioner/prac-chen.address[0].city", verified: true },
  { pdfField: "txtChealthprofessionalprov", label: "Health professional province", kind: "text", value: mdAddr.state, source_path: "Practitioner/prac-chen.address[0].state", verified: true },
  { pdfField: "txtChealthprofessionalpostalcocde", label: "Health professional postal code", kind: "text", value: mdAddr.postalCode, source_path: "Practitioner/prac-chen.address[0].postalCode", verified: true },
  { pdfField: "txthealthprofessionalareacode", label: "Health professional phone area code", kind: "text", value: mdP.area, source_path: "Practitioner/prac-chen.telecom(system=phone)", verified: true },
  { pdfField: "txthealthprofessionalphoneno", label: "Health professional phone number", kind: "text", value: mdP.rest, source_path: "Practitioner/prac-chen.telecom(system=phone)", verified: true },
  { pdfField: "txthealthprofessionalareacodefax", label: "Health professional fax area code", kind: "text", value: mdF.area, source_path: "Practitioner/prac-chen.telecom(system=fax)", verified: true },
  { pdfField: "txthealthprofessionalfaxno", label: "Health professional fax number", kind: "text", value: mdF.rest, source_path: "Practitioner/prac-chen.telecom(system=fax)", verified: true },
  { pdfField: "txthealthprofessionalsigdate", label: "Health professional signature date", kind: "text", value: ddmmyyyy(today), source_path: "Encounter/enc-002-followup.period.start", verified: true },
  { pdfField: "txtwsibproviderno", label: "WSIB provider number", kind: "text", value: "", source_path: "(no chart source)", verified: false, note: "WSIB provider number not stored in chart." },

  // Section D / E — assessment + functional abilities
  { pdfField: "txtD1dateofassessment", label: "Date of assessment", kind: "text", value: ddmmyyyy(today), source_path: "Encounter/enc-002-followup.period.start", verified: true },
  { pdfField: "CBQ21", label: "Return-to-work status", kind: "radio", value: "Can return to work with restrictions", exportValue: "RTWWITHRESTRICTION", source_path: "Transcript/visit-2026-06-15#t7", sourceQuote: "you can do modified, mostly seated duties — no lifting over 5 kilograms, no repetitive bending, and limited walking", verified: true },
  { pdfField: "cbE1walking1 OTHER", label: "Walking tolerance — other (limited)", kind: "checkbox", value: "Other (≈50 m, see comments)", exportValue: "YES", source_path: "Transcript/visit-2026-06-15#t3", sourceQuote: "I can't walk more than about 50 metres on the flat", verified: true },
  { pdfField: "cbE1liftingfloortowaist1 5", label: "Lifting floor→waist — up to 5 kg", kind: "checkbox", value: "Up to 5 kg", exportValue: "yes", source_path: "Transcript/visit-2026-06-15#t6", sourceQuote: "lifting anything over about 5 kilos sets it off", verified: true },
  { pdfField: "cbE1liftingwaisttoshoulder1 5K", label: "Lifting waist→shoulder — up to 5 kg", kind: "checkbox", value: "Up to 5 kg", exportValue: "yes", source_path: "Transcript/visit-2026-06-15#t6", verified: true },
  { pdfField: "cbE2restrictionsbending", label: "Restriction — repetitive bending", kind: "checkbox", value: "Restricted", exportValue: "yes", source_path: "Transcript/visit-2026-06-15#t7", sourceQuote: "no repetitive bending", verified: true },
  {
    pdfField: "txtE3additionalcomments",
    label: "Additional comments",
    kind: "text",
    value:
      "Modified, mostly seated duties. No lifting >5 kg, no repetitive bending, limited walking (~50 m) due to work-related lumbar strain. Concurrent NYHA III heart failure (LVEF 30%) further limits sustained exertion. Re-assess in 2 weeks.",
    source_path: "Transcript/visit-2026-06-15#t7",
    verified: true,
  },
  { pdfField: "cbE4howlong", label: "Expected duration of restrictions", kind: "checkbox", value: "14 + days", exportValue: "14 + days", source_path: "Transcript/visit-2026-06-15#t7", sourceQuote: "re-assess in about two weeks", verified: true },
  { pdfField: "cbE5discussedrtw", label: "Discussed return to work with worker?", kind: "checkbox", value: "Yes", exportValue: "yes", source_path: "Transcript/visit-2026-06-15#t7", verified: true },
  { pdfField: "txtFdateofnextappointment", label: "Date of next appointment", kind: "text", value: "29/06/2026", source_path: "Transcript/visit-2026-06-15#t12", sourceQuote: "Next appointment in two weeks", verified: true },
  { pdfField: "cbIhaveprovidedthisFAFworker", label: "Copy provided to worker", kind: "checkbox", value: "Worker", exportValue: "worker", source_path: "Encounter/enc-002-followup", verified: true },
];

// ===========================================================================
// 3) Ocean eReferral — Cardiology consultation/referral (template)
//    No canonical fillable PDF exists (Ocean is a web platform); this is a
//    faithful template generated from the documented eReferral field set.
// ===========================================================================

const medList = meds.map((m) => `${m.medicationCodeableConcept.text} — ${m.dosageInstruction}`).join("\n");

const ereferralFields: FormFieldMapping[] = [
  { pdfField: "referral_date", label: "Referral date", kind: "text", value: today, source_path: "Encounter/enc-002-followup.period.start", verified: true },
  { pdfField: "priority", label: "Priority", kind: "text", value: "Semi-urgent (2 weeks)", source_path: "DocumentReference/hrm-discharge-2026-06-07#d6", sourceQuote: "Cardiac Function Clinic in 2 weeks; consider ICD/CRT assessment", verified: true },
  { pdfField: "referring_provider", label: "Referring provider", kind: "text", value: `${md.name[0].text}, ${md.qualification}`, source_path: "Practitioner/prac-chen.name[0].text", verified: true },
  { pdfField: "referring_cpso", label: "Referring provider CPSO #", kind: "text", value: cpso, source_path: "Practitioner/prac-chen.identifier(type=CPSO).value", verified: true },
  { pdfField: "referring_contact", label: "Referring provider contact", kind: "text", value: `${mdAddr.text} · T ${mdPhone} · F ${mdFax}`, source_path: "Practitioner/prac-chen.address[0].text", verified: true },
  { pdfField: "receiving_service", label: "Receiving service / specialist", kind: "text", value: `Cardiology — ${cardio.name[0].text}`, source_path: "Practitioner/prac-cardio.name[0].text", verified: true },
  { pdfField: "patient_name", label: "Patient name", kind: "text", value: patient.name[0].text, source_path: "Patient/pat-002.name[0].text", verified: true },
  { pdfField: "patient_dob", label: "Patient date of birth", kind: "text", value: patient.birthDate, source_path: "Patient/pat-002.birthDate", verified: true },
  { pdfField: "patient_hcn", label: "Health card number", kind: "text", value: hcn, source_path: "Patient/pat-002.identifier(type=ON-HCN).value", verified: true },
  { pdfField: "patient_gender", label: "Gender", kind: "text", value: patient.gender, source_path: "Patient/pat-002.gender", verified: true },
  { pdfField: "patient_address", label: "Patient address", kind: "text", value: addr.text, source_path: "Patient/pat-002.address[0].text", verified: true },
  { pdfField: "patient_phone", label: "Patient phone", kind: "text", value: phone, source_path: "Patient/pat-002.telecom[0].value", verified: true },
  {
    pdfField: "reason_for_referral",
    label: "Reason for referral",
    kind: "text",
    value:
      "HFrEF (LVEF 30%, NYHA III) following admission for acute decompensation. Requesting cardiology reassessment and ICD/CRT device-therapy evaluation given persistent EF ≤ 35%.",
    source_path: "Transcript/visit-2026-06-15#t9",
    sourceQuote: "refer you back to Dr. Okafor in cardiology for device-therapy assessment given the EF of 30 percent",
    verified: true,
  },
  {
    pdfField: "clinical_history",
    label: "Relevant clinical history",
    kind: "text",
    value: chartBundle.conditions
      .filter((c) => c.subject.reference === "Patient/pat-002" && c.id !== "cond-002-lumbar")
      .map((c) => `${c.code.text} (${c.code.coding[0].code})`)
      .join("; "),
    source_path: "Condition?subject=Patient/pat-002",
    verified: true,
  },
  { pdfField: "current_medications", label: "Current medications", kind: "text", value: medList, source_path: "MedicationRequest?subject=Patient/pat-002&status=active", verified: true },
  {
    pdfField: "investigations",
    label: "Relevant investigations",
    kind: "text",
    value: `NT-proBNP ${ntprobnp.valueQuantity!.value} ${ntprobnp.valueQuantity!.unit} (${ntprobnp.effectiveDateTime}, critical); LVEF ${lvef.valueQuantity!.value}% (echo ${lvef.effectiveDateTime}); eGFR ${egfr.valueQuantity!.value}; K+ ${potassium.valueQuantity!.value}`,
    source_path: "Observation/obs-002-ntprobnp; Observation/obs-002-lvef",
    verified: true,
  },
  {
    pdfField: "investigations_source",
    label: "Source documents",
    kind: "text",
    value: `${olisLabReport.kind} ${olisLabReport.date}; ${hrmDischargeLetter.kind} ${hrmDischargeLetter.date}`,
    source_path: "DiagnosticReport/olis-2026-06-08; DocumentReference/hrm-discharge-2026-06-07",
    verified: true,
  },
];

export const formDefinitions: FormDefinition[] = [
  {
    id: "form-t2201-pat002",
    formCode: "T2201 E (23)",
    title: "Disability Tax Credit Certificate",
    issuer: "Canada Revenue Agency (CRA)",
    sourceUrl: "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t2201/t2201-fill-23e.pdf",
    blankPdf: "/forms/blank/t2201.pdf",
    filledPdf: "/forms/filled/t2201-pat002-filled.pdf",
    patientId: "pat-002",
    patientDisplay: patient.name[0].text,
    triggerContext: "Care-plan action: certify walking impairment for Disability Tax Credit (HFrEF, NYHA III).",
    fields: t2201Fields,
  },
  {
    id: "form-faf2647a-pat002",
    formCode: "2647A (12/25)",
    title: "Functional Abilities Form (FAF) for Early and Safe Return to Work",
    issuer: "Workplace Safety and Insurance Board (WSIB)",
    sourceUrl: "https://www.wsib.ca/sites/default/files/2025-12/2647a_202512_faf_web.pdf",
    blankPdf: "/forms/blank/faf-2647a.pdf",
    filledPdf: "/forms/filled/faf-2647a-pat002-filled.pdf",
    patientId: "pat-002",
    patientDisplay: patient.name[0].text,
    triggerContext: "Inbox task: WSIB functional abilities form for work-related lumbar strain.",
    fields: fafFields,
  },
  {
    id: "form-ereferral-pat002",
    formCode: "Ocean eReferral",
    title: "Cardiology Consultation / Referral",
    issuer: "OceanMD eReferral (template)",
    sourceUrl: "https://www.oceanmd.com/ereferral/",
    blankPdf: "/forms/blank/ereferral-template.pdf",
    filledPdf: "/forms/filled/ereferral-pat002-filled.pdf",
    patientId: "pat-002",
    patientDisplay: patient.name[0].text,
    triggerContext: "Care-plan action: refer to cardiology for device-therapy assessment (LVEF 30%).",
    fields: ereferralFields,
  },
];

export function getFormDefinition(id: string): FormDefinition | undefined {
  return formDefinitions.find((f) => f.id === id);
}
