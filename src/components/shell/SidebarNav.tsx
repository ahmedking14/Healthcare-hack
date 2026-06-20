"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Inbox,
  ClipboardList,
  Stethoscope,
  ShieldCheck,
  Sun,
  Moon,
  UserCircle,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import { Badge } from "@/components/ui/Badge";

export function SidebarNav() {
  const pathname = usePathname();
  const { role, setRole, theme, toggleTheme, getPendingSignOffCount, getPendingCarePlanCount, selectedPatientId } = useAppStore();
  const patientId = selectedPatientId ?? "pat-001";
  const pendingCarePlan = getPendingCarePlanCount(patientId);

  const navItems = [
    { href: "/inbox", label: "Inbox", icon: Inbox },
    { href: `/patient/${patientId}/checkin`, label: "Check-in", icon: MessageSquare },
    { href: `/patient/${patientId}/prep`, label: "Prep", icon: ClipboardList },
    { href: `/patient/${patientId}/visit`, label: "Visit", icon: Stethoscope },
    { href: `/patient/${patientId}/audit`, label: "Audit", icon: ShieldCheck },
  ];
  const pendingCount = getPendingSignOffCount();

  return (
    <aside className="flex h-full w-56 shrink-0 flex-col border-r border-border bg-sidebar">
      <div className="border-b border-border px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Stethoscope size={16} />
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight">Continuity Inbox</p>
            <p className="text-[10px] text-muted">Primary Care</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 p-3">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive =
            label === "Inbox"
              ? pathname === "/inbox"
              : label === "Check-in"
                ? pathname.includes("/checkin")
                : label === "Prep"
                  ? pathname.includes("/prep")
                  : label === "Visit"
                    ? pathname.includes("/visit")
                    : label === "Audit"
                      ? pathname.includes("/audit")
                      : pathname === href;

          return (
            <Link
              key={label}
              href={href}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-accent-subtle font-medium text-accent"
                  : "text-muted-foreground hover:bg-border-subtle hover:text-foreground"
              )}
            >
              <Icon size={16} />
              {label}
              {label === "Visit" && pendingCarePlan > 0 && (
                <Badge variant="warning" className="ml-auto">
                  {pendingCarePlan}
                </Badge>
              )}
              {label === "Audit" && pendingCount > 0 && (
                <Badge variant="warning" className="ml-auto">
                  {pendingCount}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-border p-3">
        <div className="rounded-md border border-border bg-surface p-2.5">
          <div className="flex items-center gap-2">
            <UserCircle size={20} className="text-muted" />
            <div className="flex-1 min-w-0">
              <p className="truncate text-xs font-medium">Dr. Sarah Chen</p>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as "clinician" | "support" | "lead")}
                className="mt-0.5 w-full bg-transparent text-[10px] text-muted outline-none"
              >
                <option value="clinician">Clinician</option>
                <option value="support">Support Staff</option>
                <option value="lead">Clinical Lead</option>
              </select>
            </div>
          </div>
        </div>

        <button
          onClick={toggleTheme}
          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-border-subtle hover:text-foreground"
        >
          {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
      </div>
    </aside>
  );
}
