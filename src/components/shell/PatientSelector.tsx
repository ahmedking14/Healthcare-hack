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
      : pathname.includes("/forms")
        ? "forms"
        : pathname.includes("/checkin")
          ? "checkin"
          : "prep";
    router.push(`/patient/${id}/${segment}`);
  };

  return (
    <div className="flex gap-1.5 overflow-x-auto">
      {patients.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => handleChange(p.id)}
          className={cn(
            "shrink-0 rounded-lg px-3 py-1.5 text-xs transition-all",
            selectedPatientId === p.id
              ? "btn-accent font-medium"
              : "glass-inset text-muted-foreground hover:text-foreground"
          )}
        >
          {p.name.split(" ")[0]} {p.name.split(" ")[1]?.[0]}.
        </button>
      ))}
    </div>
  );
}
