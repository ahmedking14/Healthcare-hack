import type { InboxItem, PriorityResult } from "@/types";

const URGENT_KEYWORDS = [
  "chest pain",
  "short of breath",
  "suicidal",
  "critical",
  "weight gain",
  "dyspnea",
  "180-210",
  "isolating",
  "worried",
];

const HIGH_RISK_TYPES = ["lab_result", "symptom_report", "caregiver_concern"];

export function scoreInboxItem(item: InboxItem): PriorityResult {
  let score = 30;
  const reasons: string[] = [];
  const bodyLower = `${item.subject} ${item.body}`.toLowerCase();

  if (item.linkedLabs.length > 0) {
    score += 25;
    if (!reasons.some((r) => r.includes("lab"))) {
      reasons.push("Linked abnormal or pending lab result");
    }
  }

  if (item.linkedTasks.length > 0) {
    score += 10;
  }

  if (HIGH_RISK_TYPES.includes(item.threadType)) {
    score += 20;
  }

  for (const kw of URGENT_KEYWORDS) {
    if (bodyLower.includes(kw)) {
      score += 15;
      break;
    }
  }

  if (item.senderType === "caregiver") {
    score += 12;
    reasons.push("Caregiver concern flagged");
  }

  if (item.threadType === "care_gap") {
    score += 5;
  }

  if (item.reviewRequired) {
    score += 8;
  }

  // Use pre-seeded reasons from mock data when available
  const finalReasons =
    item.predictedReasons.length > 0
      ? item.predictedReasons.slice(0, 3)
      : reasons.length > 0
        ? reasons.slice(0, 3)
        : ["Routine message requiring review"];

  let label: PriorityResult["label"];
  if (score >= 85) label = "Urgent";
  else if (score >= 65) label = "Today";
  else if (score >= 40) label = "Routine";
  else label = "FYI";

  return {
    score: Math.min(score, 100),
    label,
    reasons: finalReasons,
    confidence: item.confidence,
    reviewRequired: item.reviewRequired || label === "Urgent",
    suggestedAction: item.suggestedAction,
    suggestedOwner: item.suggestedOwner,
    estimatedEffort: item.estimatedEffort,
  };
}

export function sortInboxItems(items: InboxItem[]): InboxItem[] {
  const priorityOrder: Record<string, number> = { Urgent: 0, Today: 1, Routine: 2, FYI: 3 };
  return [...items].sort((a, b) => {
    const pDiff = priorityOrder[a.predictedPriority] - priorityOrder[b.predictedPriority];
    if (pDiff !== 0) return pDiff;
    return b.priorityScore - a.priorityScore;
  });
}
