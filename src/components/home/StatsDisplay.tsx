"use client";

import { useAppContext } from "@/context/AppContext";
import { usePredictionStore } from "@/lib/store";
import { formatUptime } from "@/lib/utils";

export function StatsDisplay() {
  const { health, modelsInfo } = useAppContext();
  const predictionHistory = usePredictionStore((state) => state.predictionHistory);

  const averageAccuracy =
    modelsInfo
      ? ((modelsInfo.dataset1.accuracy + modelsInfo.dataset2.accuracy) / 2) * 100
      : 0;

  return (
    <section className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">Total Predictions Saved</p>
        <p className="mt-2 text-2xl font-bold text-zinc-900">{predictionHistory.length}</p>
      </div>
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">Average Model Accuracy</p>
        <p className="mt-2 text-2xl font-bold text-zinc-900">{averageAccuracy.toFixed(1)}%</p>
      </div>
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">Platform Uptime</p>
        <p className="mt-2 text-2xl font-bold text-zinc-900">
          {health ? formatUptime(health.uptime) : "Unknown"}
        </p>
      </div>
    </section>
  );
}
