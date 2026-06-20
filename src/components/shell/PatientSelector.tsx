"use client";

import { patients } from "@/lib/mock-data/patients";
import { useAppStore } from "@/store/app-store";
import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function PatientSelector() {
  const { selectedPatientId, setSelectedPatient } = useAppStore();
  const router = useRouter();
  const pathname = usePathname();

  const handleChange = (id: string) => {
    setSelectedPatient(id);
    const segment = pathname.includes("/visit")
      ? "visit"
      : pathname.includes("/audit")
        ? "audit"
        : "prep";
    router.push(`/patient/${id}/${segment}`);
  };

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {patients.map((p) => (
        <button
          key={p.id}
          onClick={() => handleChange(p.id)}
          className={cn(
            "shrink-0 rounded-md border px-3 py-1.5 text-xs transition-colors",
            selectedPatientId === p.id
              ? "border-accent bg-accent-subtle font-medium text-accent"
              : "border-border bg-surface text-muted-foreground hover:border-accent/50"
          )}
        >
          {p.name.split(" ")[0]} {p.name.split(" ")[1]?.[0]}.
          <span className="ml-1 text-[10px] opacity-70">{p.primaryConditions[0]}</span>
        </button>
      ))}
    </div>
  );
}
