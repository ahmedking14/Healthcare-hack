import { PDFDocument } from "pdf-lib";
import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("usage: node inspect-pdf.mjs <path-to-pdf>");
  process.exit(1);
}

const bytes = readFileSync(file);
const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
const form = doc.getForm();
const fields = form.getFields();

console.log(`FILE: ${file}`);
console.log(`PAGES: ${doc.getPageCount()}`);
console.log(`FIELD COUNT: ${fields.length}`);
console.log("---");
for (const f of fields) {
  const type = f.constructor.name;
  const name = f.getName();
  let extra = "";
  if (type === "PDFRadioGroup") {
    extra = ` options=[${f.getOptions().join(" | ")}]`;
  } else if (type === "PDFDropdown" || type === "PDFOptionList") {
    extra = ` options=[${f.getOptions().join(" | ")}]`;
  } else if (type === "PDFCheckBox") {
    extra = ` (checkbox)`;
  }
  console.log(`${type}\t${name}${extra}`);
}
