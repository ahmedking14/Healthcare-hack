/**
 * Fill engine.
 *
 * - T2201 + FAF 2647A: build XFDF from the mappings and fill the *real* official
 *   PDFs with `pdftk fill_form ... drop_xfa` (drop_xfa makes the values render in
 *   every viewer, incl. browsers).
 * - Ocean eReferral: no canonical fillable PDF exists, so a faithful template is
 *   generated with pdf-lib (blank + filled).
 * - Writes a provenance JSON per form and verifies each chart `source_path`.
 *
 * Run: npx tsx scripts/fill-forms.mts
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { formDefinitions } from "../src/lib/forms/mappings.ts";
import { resolveSourcePath } from "../src/lib/forms/fhir.ts";
import type { FormDefinition, FormFieldMapping } from "../src/lib/forms/types.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = join(root, "public");
const filledDir = join(pub, "forms", "filled");
mkdirSync(filledDir, { recursive: true });

function xmlEscape(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function buildXfdf(fields: FormFieldMapping[]): string {
  const rows = fields
    .filter((f) => (f.kind === "text" ? f.value !== "" : !!f.exportValue))
    .map((f) => {
      const v = f.kind === "text" || f.kind === "choice" ? f.value : (f.exportValue ?? "");
      return `    <field name="${xmlEscape(f.pdfField)}"><value>${xmlEscape(v)}</value></field>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<xfdf xmlns="http://ns.adobe.com/xfdf/" xml:space="preserve">\n  <fields>\n${rows}\n  </fields>\n</xfdf>\n`;
}

function fillWithPdftk(def: FormDefinition) {
  const blank = join(pub, def.blankPdf.replace(/^\//, ""));
  const out = join(pub, def.filledPdf.replace(/^\//, ""));
  if (!existsSync(blank)) {
    console.warn(`  ! blank PDF missing, skipping: ${blank}`);
    return;
  }
  const xfdfPath = join(filledDir, `${def.id}.xfdf`);
  writeFileSync(xfdfPath, buildXfdf(def.fields), "utf8");
  execFileSync("pdftk", [blank, "fill_form", xfdfPath, "output", out, "drop_xfa"], { stdio: "pipe" });
  console.log(`  ✓ ${def.formCode} -> ${def.filledPdf}`);
}

// ---------------------------------------------------------------------------
// Ocean eReferral template (pdf-lib)
// ---------------------------------------------------------------------------

async function buildEReferral(def: FormDefinition, withValues: boolean): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  let page = pdf.addPage([612, 792]); // Letter
  const M = 48;
  let y = 792 - M;
  const ink = rgb(0.1, 0.12, 0.16);
  const muted = rgb(0.45, 0.47, 0.52);
  const accent = rgb(0.13, 0.42, 0.55);
  const lineColor = rgb(0.8, 0.82, 0.86);

  const get = (name: string) => def.fields.find((f) => f.pdfField === name);

  function ensure(space: number) {
    if (y - space < M) {
      page = pdf.addPage([612, 792]);
      y = 792 - M;
    }
  }
  function heading(text: string) {
    ensure(28);
    page.drawText(text, { x: M, y, size: 11, font: bold, color: accent });
    y -= 6;
    page.drawLine({ start: { x: M, y }, end: { x: 612 - M, y }, thickness: 0.8, color: accent });
    y -= 16;
  }
  function row(labelName: string) {
    const f = get(labelName);
    if (!f) return;
    ensure(34);
    page.drawText(f.label.toUpperCase(), { x: M, y, size: 7, font: bold, color: muted });
    y -= 12;
    const text = withValues ? (f.value || (f.verified ? "" : "[ unverified — clinician to complete ]")) : "";
    const lines = wrap(text, font, 10, 612 - 2 * M);
    if (lines.length === 0) lines.push("");
    for (const ln of lines) {
      ensure(14);
      page.drawText(ln, { x: M, y, size: 10, font, color: ink });
      y -= 13;
    }
    page.drawLine({ start: { x: M, y: y + 3 }, end: { x: 612 - M, y: y + 3 }, thickness: 0.5, color: lineColor });
    y -= 8;
  }

  function sanitize(text: string): string {
    return text
      .replace(/≤/g, "<=")
      .replace(/≥/g, ">=")
      .replace(/≈/g, "~")
      .replace(/[–—]/g, "-")
      .replace(/[·•]/g, "-")
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'");
  }

  function wrap(textRaw: string, f: typeof font, size: number, maxW: number): string[] {
    const text = sanitize(textRaw);
    const out: string[] = [];
    for (const para of text.split("\n")) {
      if (para === "") {
        out.push("");
        continue;
      }
      let line = "";
      for (const word of para.split(" ")) {
        const trial = line ? `${line} ${word}` : word;
        if (f.widthOfTextAtSize(trial, size) > maxW && line) {
          out.push(line);
          line = word;
        } else {
          line = trial;
        }
      }
      if (line) out.push(line);
    }
    return out;
  }

  // Title block
  page.drawText("Ocean eReferral", { x: M, y, size: 18, font: bold, color: accent });
  y -= 18;
  page.drawText("Consultation / Referral  -  template modelled on the OceanMD eReferral field set", {
    x: M,
    y,
    size: 8,
    font,
    color: muted,
  });
  y -= 24;

  heading("Referral");
  row("referral_date");
  row("priority");
  row("receiving_service");

  heading("Referring Provider");
  row("referring_provider");
  row("referring_cpso");
  row("referring_contact");

  heading("Patient");
  row("patient_name");
  row("patient_dob");
  row("patient_hcn");
  row("patient_gender");
  row("patient_address");
  row("patient_phone");

  heading("Clinical");
  row("reason_for_referral");
  row("clinical_history");
  row("current_medications");
  row("investigations");
  row("investigations_source");

  ensure(40);
  y -= 4;
  page.drawText("Provider signature: ____________________________     Date: ______________", {
    x: M,
    y,
    size: 9,
    font,
    color: muted,
  });

  return pdf.save();
}

// ---------------------------------------------------------------------------
// Provenance + source verification
// ---------------------------------------------------------------------------

function writeProvenance(def: FormDefinition) {
  let chartChecked = 0;
  let chartResolved = 0;
  const fields = def.fields.map((f) => {
    let resolved: boolean | undefined;
    const isChartPath = /^(Patient|Condition|MedicationRequest|Observation|Encounter|Practitioner)\//.test(f.source_path) && f.source_path.includes(".") && !f.source_path.includes("?");
    if (isChartPath && f.verified) {
      chartChecked++;
      const v = resolveSourcePath(f.source_path.replace(/\(.*?\)/g, ""));
      resolved = v !== undefined;
      if (resolved) chartResolved++;
    }
    return {
      field: f.pdfField,
      label: f.label,
      value: f.value,
      source_path: f.source_path,
      sourceQuote: f.sourceQuote,
      verified: f.verified,
      ...(resolved !== undefined ? { source_resolves: resolved } : {}),
    };
  });
  const provenance = {
    formId: def.id,
    formCode: def.formCode,
    title: def.title,
    issuer: def.issuer,
    sourceUrl: def.sourceUrl,
    patient: def.patientDisplay,
    generatedAt: new Date().toISOString(),
    summary: {
      total: fields.length,
      verified: fields.filter((f) => f.verified).length,
      unverified: fields.filter((f) => !f.verified).length,
      chartPathsChecked: chartChecked,
      chartPathsResolved: chartResolved,
    },
    fields,
  };
  writeFileSync(join(filledDir, `${def.id}.provenance.json`), JSON.stringify(provenance, null, 2), "utf8");
  return provenance.summary;
}

// ---------------------------------------------------------------------------

async function main() {
  console.log("Filling forms from chart fixtures...\n");
  for (const def of formDefinitions) {
    console.log(`• ${def.formCode} — ${def.title} (${def.patientDisplay})`);
    if (def.id === "form-ereferral-pat002") {
      const blank = await buildEReferral(def, false);
      const filled = await buildEReferral(def, true);
      writeFileSync(join(pub, def.blankPdf.replace(/^\//, "")), blank);
      writeFileSync(join(pub, def.filledPdf.replace(/^\//, "")), filled);
      console.log(`  ✓ generated eReferral template + filled -> ${def.filledPdf}`);
    } else {
      fillWithPdftk(def);
    }
    const s = writeProvenance(def);
    console.log(`  provenance: ${s.verified} verified / ${s.unverified} unverified; chart paths resolved ${s.chartPathsResolved}/${s.chartPathsChecked}\n`);
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
