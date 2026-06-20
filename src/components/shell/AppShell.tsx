"use client";

import { useAppStore } from "@/store/app-store";
import { AuditRail } from "@/components/audit/AuditRail";
import { SidebarNav } from "@/components/shell/SidebarNav";
import { TopContextBar } from "@/components/shell/TopContextBar";
import { cn } from "@/lib/utils";
import { PanelRightOpen, PanelRightClose } from "lucide-react";

interface AppShellProps {
  children: React.ReactNode;
  patientId?: string;
  visitStatus?: string;
  showAuditRail?: boolean;
}

export function AppShell({ children, patientId, visitStatus, showAuditRail = true }: AppShellProps) {
  const { auditRailOpen, setAuditRailOpen } = useAppStore();

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <SidebarNav />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopContextBar patientId={patientId} visitStatus={visitStatus} />

        <div className="flex min-h-0 flex-1">
          <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>

          {showAuditRail && (
            <>
              {/* Desktop audit rail */}
              <div
                className={cn(
                  "hidden shrink-0 border-l border-border bg-rail transition-all duration-200 lg:block",
                  auditRailOpen ? "w-80 xl:w-96" : "w-0 overflow-hidden border-l-0"
                )}
              >
                {auditRailOpen && <AuditRail patientId={patientId} />}
              </div>

              {/* Mobile/tablet drawer toggle */}
              <button
                onClick={() => setAuditRailOpen(!auditRailOpen)}
                className="fixed bottom-4 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg lg:hidden"
                aria-label="Toggle audit panel"
              >
                {auditRailOpen ? <PanelRightClose size={18} /> : <PanelRightOpen size={18} />}
              </button>

              {/* Mobile drawer overlay */}
              {auditRailOpen && (
                <div className="fixed inset-0 z-20 lg:hidden">
                  <div
                    className="absolute inset-0 bg-black/30"
                    onClick={() => setAuditRailOpen(false)}
                  />
                  <div className="absolute right-0 top-14 h-[calc(100%-3.5rem)] w-80 overflow-y-auto border-l border-border bg-rail shadow-xl">
                    <AuditRail patientId={patientId} />
                  </div>
                </div>
              )}

              {/* Desktop toggle */}
              <button
                onClick={() => setAuditRailOpen(!auditRailOpen)}
                className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 rounded-l-md border border-r-0 border-border bg-surface p-1 text-muted hover:text-foreground lg:block"
                style={{ right: auditRailOpen ? "var(--rail-width, 20rem)" : 0 }}
                aria-label="Toggle audit panel"
              >
                {auditRailOpen ? <PanelRightClose size={14} /> : <PanelRightOpen size={14} />}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
