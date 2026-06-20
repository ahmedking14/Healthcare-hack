/**
 * Types shared by the form-fill mappings, the fill engine (scripts/fill-forms.mjs),
 * and the dashboard approval UI.
 */

export type FieldKind = "text" | "checkbox" | "radio" | "choice";

/**
 * A single mapping entry: it ties one official PDF form field to the chart
 * resource / transcript span that should populate it.
 *
 * - `pdfField`     exact AcroForm field name (from `pdftk dump_data_fields`)
 * - `exportValue`  for checkbox/radio fields, the "on" state to set
 * - `value`        the resolved value written into the PDF (and shown in UI)
 * - `source_path`  provenance pointer — every entry MUST have one
 * - `verified`     false => no reliable source; flagged "unverified", not guessed
 */
export interface FormFieldMapping {
  pdfField: string;
  label: string;
  kind: FieldKind;
  value: string;
  exportValue?: string;
  source_path: string;
  sourceQuote?: string;
  verified: boolean;
  note?: string;
}

export type FormStatus = "pending_review" | "approved" | "rejected" | "submitted";

export interface FormDefinition {
  id: string;
  formCode: string;
  title: string;
  issuer: string;
  sourceUrl: string;
  blankPdf: string; // public path
  filledPdf: string; // public path (generated)
  patientId: string;
  patientDisplay: string;
  /** task/context in the app this form automates */
  triggerContext: string;
  fields: FormFieldMapping[];
}

export interface FormFillSummary {
  total: number;
  verified: number;
  unverified: number;
}

export function summarize(fields: FormFieldMapping[]): FormFillSummary {
  const filled = fields.filter((f) => f.value !== "" || f.kind !== "text");
  return {
    total: filled.length,
    verified: filled.filter((f) => f.verified).length,
    unverified: filled.filter((f) => !f.verified).length,
  };
}
