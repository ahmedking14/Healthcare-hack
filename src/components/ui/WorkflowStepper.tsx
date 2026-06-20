"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Inbox, MessageSquare, ClipboardList, Stethoscope, ListChecks } from "lucide-react";

interface WorkflowStepperProps {
  patientId: string;
}

const steps = [
  { key: "inbox", label: "Inbox", icon: Inbox, href: "/inbox" },
  { key: "checkin", label: "Check-in", icon: MessageSquare, href: (id: string) => `/patient/${id}/checkin` },
  { key: "prep", label: "Prep", icon: ClipboardList, href: (id: string) => `/patient/${id}/prep` },
  { key: "visit", label: "Visit", icon: Stethoscope, href: (id: string) => `/patient/${id}/visit` },
  { key: "actions", label: "Care Plan", icon: ListChecks, href: (id: string) => `/patient/${id}/visit#care-plan` },
];

export function WorkflowStepper({ patientId }: WorkflowStepperProps) {
  const pathname = usePathname();

  const activeKey = pathname === "/inbox"
    ? "inbox"
    : pathname.includes("/checkin")
      ? "checkin"
      : pathname.includes("/prep")
        ? "prep"
        : pathname.includes("/visit")
          ? "visit"
          : "inbox";

  const activeIndex = steps.findIndex((s) => s.key === activeKey);

  return (
    <nav aria-label="Workflow progress" className="glass-panel rounded-2xl px-3 py-2.5 overflow-x-auto">
      <ol className="flex min-w-max items-center gap-0">
        {steps.map((step, i) => {
          const href = typeof step.href === "function" ? step.href(patientId) : step.href;
          const isActive = step.key === activeKey;
          const isPast = i < activeIndex;
          const Icon = step.icon;

          return (
            <li key={step.key} className="flex items-center">
              {i > 0 && (
                <div
                  className={cn(
                    "mx-1.5 h-px w-6 sm:w-10",
                    isPast || isActive ? "bg-accent/60" : "bg-border-subtle"
                  )}
                />
              )}
              <Link
                href={href}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                  isActive
                    ? "btn-accent shadow-md"
                    : isPast
                      ? "bg-accent-subtle text-accent"
                      : "glass-inset text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon size={13} />
                <span className="hidden sm:inline">{step.label}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
