"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { getHealth, getModelsInfo } from "@/lib/api";
import { HealthResponse, ModelsInfoResponse } from "@/types";

interface AppContextValue {
  health: HealthResponse | null;
  modelsInfo: ModelsInfoResponse | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [modelsInfo, setModelsInfo] = useState<ModelsInfoResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    try {
      setLoading(true);
      setError(null);
      const [healthData, modelData] = await Promise.all([getHealth(), getModelsInfo()]);
      setHealth(healthData);
      setModelsInfo(modelData);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load app metadata";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  const value = useMemo(
    () => ({
      health,
      modelsInfo,
      loading,
      error,
      refresh,
    }),
    [health, modelsInfo, loading, error]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}
