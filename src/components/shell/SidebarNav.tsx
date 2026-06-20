"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Inbox, ClipboardList, Stethoscope, FileText, Sun, Moon, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";

/** Unified nav — inbox + single patient workflow (no separate check-in/audit tabs) */
export function SidebarNav() {
  const pathname = usePathname();
  const { role, setRole, theme, toggleTheme, getPendingSignOffCount, getPendingCarePlanCount, getPendingFormsCount, selectedPatientId } = useAppStore();
  const patientId = selectedPatientId ?? "pat-001";
  const pending = getPendingSignOffCount(patientId) + getPendingCarePlanCount(patientId);
  const pendingForms = getPendingFormsCount(patientId);

  const navItems = [
    { href: "/inbox", label: "Inbox", icon: Inbox, match: () => pathname === "/inbox", badge: 0 },
    { href: `/patient/${patientId}/prep`, label: "Prep", icon: ClipboardList, match: () => pathname.includes("/prep") || pathname.includes("/checkin"), badge: 0 },
    { href: `/patient/${patientId}/visit`, label: "Visit", icon: Stethoscope, match: () => pathname.includes("/visit"), badge: pending },
    { href: `/patient/${patientId}/forms`, label: "Forms", icon: FileText, match: () => pathname.includes("/forms"), badge: pendingForms },
  ];

  return (
    <aside className="glass-sidebar relative z-10 flex h-full w-[4.5rem] shrink-0 flex-col items-center lg:w-52 lg:items-stretch">
      <div className="flex w-full flex-col items-center border-b border-border-subtle px-2 py-4 lg:items-start lg:px-4">
        <div className="btn-accent flex h-9 w-9 items-center justify-center rounded-xl shadow-lg">
          <Stethoscope size={16} />
        </div>
        <p className="mt-2 hidden text-sm font-semibold lg:block">Ad-Hoc</p>
      </div>

      <nav className="flex w-full flex-1 flex-col items-center gap-1 p-2 lg:items-stretch lg:p-3">
        {navItems.map(({ href, label, icon: Icon, match, badge }) => {
          const isActive = match();
          return (
            <Link
              key={label}
              href={href}
              title={label}
              className={cn(
                "relative flex w-full items-center justify-center gap-2.5 rounded-xl py-2.5 text-sm transition-all lg:justify-start lg:px-3",
                isActive
                  ? "btn-accent font-semibold shadow-md"
                  : "text-muted-foreground hover:glass-inset hover:text-foreground"
              )}
            >
              <Icon size={18} className="shrink-0" />
              <span className="hidden lg:inline">{label}</span>
              {badge > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-warning text-[9px] font-bold text-foreground lg:static lg:ml-auto lg:h-auto lg:w-auto lg:rounded-lg lg:bg-warning-subtle lg:px-1.5 lg:py-0.5 lg:text-xs">
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="w-full space-y-1 border-t border-border-subtle p-2 lg:p-3">
        <div className="hidden lg:block glass-inset rounded-xl p-2.5">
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
        <button
          type="button"
          onClick={toggleTheme}
          className="flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-muted-foreground hover:glass-inset lg:justify-start lg:px-3"
          title="Toggle theme"
        >
          {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          <span className="hidden text-sm lg:inline">{theme === "light" ? "Dark" : "Light"}</span>
        </button>
        <div className="flex justify-center lg:hidden">
          <UserCircle size={20} className="text-muted" />
        </div>
      </div>
    </aside>
  );
}
