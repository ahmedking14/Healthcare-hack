"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store/app-store";
import { applyTheme, getStoredTheme } from "@/lib/theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useAppStore((s) => s.theme);

  useEffect(() => {
    const stored = getStoredTheme();
    useAppStore.setState({ theme: stored });
    applyTheme(stored);
  }, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return <>{children}</>;
}
