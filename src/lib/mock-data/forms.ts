import type { FilledForm } from "@/types";
import { formDefinitions } from "@/lib/forms/mappings";
import { summarize } from "@/lib/forms/types";

export const filledForms: FilledForm[] = formDefinitions.map((def) => {
  const s = summarize(def.fields);
  return {
    id: def.id,
    patientId: def.patientId,
    formCode: def.formCode,
    title: def.title,
    issuer: def.issuer,
    sourceUrl: def.sourceUrl,
    blankPdf: def.blankPdf,
    filledPdf: def.filledPdf,
    triggerContext: def.triggerContext,
    status: "pending_review",
    fieldCount: s.total,
    verifiedCount: s.verified,
    unverifiedCount: s.unverified,
  };
});
