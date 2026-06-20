"use client";

import { useAppStore } from "@/store/app-store";
import { AuditRail } from "@/components/audit/AuditRail";
import { SidebarNav } from "@/components/shell/SidebarNav";
import { TopContextBar } from "@/components/shell/TopContextBar";
import { MeshBackground } from "@/components/shell/MeshBackground";
import { cn } from "@/lib/utils";
import { PanelRightOpen, PanelRightClose } from "lucide-react";

interface AppShellProps {
  children: React.ReactNode;
  patientId?: string;
  visitStatus?: string;
  showAuditRail?: boolean;
}

export function AppShell({ children, patientId, visitStatus, showAuditRail = true }: AppShellProps) {
  const { auditRailOpen, setAuditRailOpen, getPendingSignOffCount } = useAppStore();
  const pendingSignOffs = patientId ? getPendingSignOffCount(patientId) : 0;

  return (
    <div className="relative flex h-screen overflow-hidden">
      <MeshBackground />

      <div className="relative z-10 flex min-h-0 w-full">
        <SidebarNav />

        <div className="flex min-w-0 flex-1 flex-col">
          <TopContextBar patientId={patientId} visitStatus={visitStatus} />

          <div className="flex min-h-0 flex-1">
            <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>

            {showAuditRail && (
              <>
                <div className="hidden shrink-0 lg:flex">
                  <button
                    type="button"
                    onClick={() => setAuditRailOpen(!auditRailOpen)}
                    aria-label={auditRailOpen ? "Close trust panel" : "Open trust panel"}
                    aria-expanded={auditRailOpen}
                    className={cn(
                      "relative flex w-7 shrink-0 flex-col items-center justify-center",
                      "glass-inset border-l border-border-subtle text-muted",
                      "transition-colors hover:text-foreground"
                    )}
                  >
                    {auditRailOpen ? <PanelRightClose size={14} /> : <PanelRightOpen size={14} />}
                    {!auditRailOpen && pendingSignOffs > 0 && (
                      <span className="absolute -left-0.5 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-warning" />
                    )}
                  </button>

                  <aside
                    className={cn(
                      "overflow-hidden border-l border-border-subtle transition-[width] duration-200 ease-out",
                      "glass-sidebar",
                      auditRailOpen ? "w-80 xl:w-96" : "w-0 border-l-0"
                    )}
                  >
                    {auditRailOpen && <AuditRail patientId={patientId} />}
                  </aside>
                </div>

                <button
                  type="button"
                  onClick={() => setAuditRailOpen(!auditRailOpen)}
                  className="btn-accent fixed bottom-4 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
                  aria-label="Toggle audit panel"
                >
                  {auditRailOpen ? <PanelRightClose size={18} /> : <PanelRightOpen size={18} />}
                  {!auditRailOpen && pendingSignOffs > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-warning text-[9px] font-bold">
                      {pendingSignOffs}
                    </span>
                  )}
                </button>

                {auditRailOpen && (
                  <div className="fixed inset-0 z-20 lg:hidden">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setAuditRailOpen(false)} />
                    <div className="glass-panel-strong absolute right-0 top-14 h-[calc(100%-3.5rem)] w-80 overflow-y-auto">
                      <AuditRail patientId={patientId} />
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
