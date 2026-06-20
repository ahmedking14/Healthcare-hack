/**
 * Provenance of the blank official form templates used in this demo.
 * "retrieved" forms were fetched directly into public/forms/blank/.
 * "recorded" forms could not be auto-fetched; the exact canonical URL is logged
 * per the task (search the Ontario Central Forms Repository / Service Canada).
 */

export interface FormSource {
  code: string;
  title: string;
  issuer: string;
  url: string;
  status: "retrieved" | "recorded";
  localPath?: string;
  fillable?: "acroform" | "xfa-hybrid" | "generated-template";
  notes?: string;
}

export const formSources: FormSource[] = [
  {
    code: "T2201",
    title: "Disability Tax Credit Certificate",
    issuer: "Canada Revenue Agency",
    url: "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t2201/t2201-fill-23e.pdf",
    status: "retrieved",
    localPath: "/forms/blank/t2201.pdf",
    fillable: "xfa-hybrid",
    notes: "Landing: canada.ca/en/revenue-agency/services/forms-publications/forms/t2201.html",
  },
  {
    code: "2647A",
    title: "Functional Abilities Form (FAF) for Early and Safe Return to Work",
    issuer: "WSIB",
    url: "https://www.wsib.ca/sites/default/files/2025-12/2647a_202512_faf_web.pdf",
    status: "retrieved",
    localPath: "/forms/blank/faf-2647a.pdf",
    fillable: "acroform",
    notes: "Index: wsib.ca/en/healthcareforms",
  },
  {
    code: "Form 8 (0008A)",
    title: "Health Professional's Report",
    issuer: "WSIB",
    url: "https://www.wsib.ca/sites/default/files/2024-10/0008a_08_11_fs_web.pdf",
    status: "retrieved",
    localPath: "/forms/blank/wsib-form8-0008a.pdf",
    fillable: "acroform",
  },
  {
    code: "Form 26 (0896A)",
    title: "Health Professional's Progress Report",
    issuer: "WSIB",
    url: "https://www.wsib.ca/sites/default/files/2025-03/0896a.pdf",
    status: "retrieved",
    localPath: "/forms/blank/wsib-form26-0896a.pdf",
    fillable: "acroform",
  },
  {
    code: "Ocean eReferral",
    title: "Cardiology Consultation / Referral (template)",
    issuer: "OceanMD",
    url: "https://www.oceanmd.com/ereferral/",
    status: "recorded",
    localPath: "/forms/blank/ereferral-template.pdf",
    fillable: "generated-template",
    notes: "Ocean eReferral is a web platform with no canonical downloadable fillable PDF; a faithful template is generated from its documented field set.",
  },
  {
    code: "ODSP HSR + ADLI",
    title: "Health Status Report and Activities of Daily Living Index",
    issuer: "Ontario Ministry of Children, Community and Social Services",
    url: "https://www.ontario.ca/page/guide-completing-disability-determination-package",
    status: "recorded",
    notes: "Disability Determination Package; ServiceOntario Central Forms Repository (forms.mgcs.gov.on.ca). Not directly fetchable without an interactive session.",
  },
  {
    code: "014-4406-87",
    title: "EAP Request for an Unlisted Drug Product",
    issuer: "Ontario Ministry of Health (Exceptional Access Program)",
    url: "https://forms.mgcs.gov.on.ca/en/dataset/014-4406-87",
    status: "recorded",
    notes: "Ontario Central Forms Repository. Generic EAP form also available via the same repository.",
  },
  {
    code: "ISP-2519",
    title: "CPP Disability Benefit — Medical Report",
    issuer: "Service Canada",
    url: "https://catalogue.servicecanada.gc.ca/content/EForms/en/Detail.html?Form=ISP2519",
    status: "recorded",
    notes: "Service Canada forms catalogue.",
  },
  {
    code: "INS5140",
    title: "EI Medical Certificate",
    issuer: "Service Canada",
    url: "https://catalogue.servicecanada.gc.ca/content/EForms/en/Detail.html?Form=INS5140",
    status: "recorded",
    notes: "Service Canada forms catalogue.",
  },
];
