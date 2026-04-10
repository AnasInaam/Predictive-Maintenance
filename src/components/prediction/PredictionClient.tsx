"use client";

import { useCallback, useEffect, useState } from "react";

import { Dataset1Form } from "@/components/prediction/Dataset1Form";
import { Dataset2Form } from "@/components/prediction/Dataset2Form";
import { LoadingState } from "@/components/prediction/LoadingState";
import { PredictionResult } from "@/components/prediction/PredictionResult";
import { MODEL_LABELS } from "@/lib/constants";
import { predictDataset1, predictDataset2 } from "@/lib/api";
import { usePredictionStore } from "@/lib/store";
import { Dataset1Input, Dataset2Input, ModelId, PredictionResponse } from "@/types";

interface PredictionClientProps {
  modelId: ModelId;
}

export function PredictionClient({ modelId }: PredictionClientProps) {
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastInput, setLastInput] = useState<Dataset1Input | Dataset2Input | null>(null);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [probabilityHistory, setProbabilityHistory] = useState<number[]>([]);

  const { predictionHistory, addPrediction, setLoading, isLoading, setModel } = usePredictionStore();

  useEffect(() => {
    setModel(modelId);
  }, [modelId, setModel]);

  const onDataset1Submit = useCallback(async (data: Dataset1Input) => {
    try {
      setLoading(true);
      setError(null);
      const response = await predictDataset1(data);
      setResult(response);
      setLastInput(data);
      setProbabilityHistory((prev) => [...prev.slice(-23), response.failure_probability]);
    } catch (err) {
      const message =
        typeof err === "object" && err && "error" in err
          ? String((err as { error: string }).error)
          : "Failed to fetch prediction";
      setError(message);
      setResult(null);
    } finally {
      setLoading(false);
    }
  }, [setLoading]);

  const onDataset2Submit = useCallback(async (data: Dataset2Input) => {
    try {
      setLoading(true);
      setError(null);
      const response = await predictDataset2(data);
      setResult(response);
      setLastInput(data);
      setProbabilityHistory((prev) => [...prev.slice(-23), response.failure_probability]);
    } catch (err) {
      const message =
        typeof err === "object" && err && "error" in err
          ? String((err as { error: string }).error)
          : "Failed to fetch prediction";
      setError(message);
      setResult(null);
    } finally {
      setLoading(false);
    }
  }, [setLoading]);

  function handleSave() {
    if (!result || !lastInput) {
      return;
    }

    addPrediction({
      id: crypto.randomUUID(),
      modelId,
      input: lastInput,
      result,
      savedAt: new Date().toISOString(),
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-5 rounded-3xl border border-zinc-200 bg-white/90 p-6 shadow-sm backdrop-blur">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950">Predict Equipment Status</h1>
          <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
            {MODEL_LABELS[modelId]}
          </span>
          {simulationRunning ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-900">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-600" />
              Live Simulation
            </span>
          ) : null}
        </div>

        <p className="text-sm leading-relaxed text-zinc-700">
          Enter real-time operational data to estimate failure risk and maintenance urgency.
        </p>

        {modelId === "dataset1" ? (
          <Dataset1Form onSubmit={onDataset1Submit} onSimulationChange={setSimulationRunning} />
        ) : (
          <Dataset2Form onSubmit={onDataset2Submit} onSimulationChange={setSimulationRunning} />
        )}

        {isLoading ? <LoadingState /> : null}
        {error ? <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

        {result && lastInput ? (
          <PredictionResult
            modelId={modelId}
            result={result}
            input={lastInput}
            simulationRunning={simulationRunning}
            probabilityHistory={probabilityHistory}
            onReset={() => {
              setResult(null);
              setError(null);
              setProbabilityHistory([]);
            }}
            onSave={handleSave}
          />
        ) : null}
      </div>

      <aside className="rounded-3xl border border-zinc-200 bg-white/90 p-5 shadow-sm backdrop-blur">
        <h2 className="text-lg font-semibold tracking-tight text-zinc-950">Recent Saved Predictions</h2>
        <ul className="mt-3 space-y-2 text-sm text-zinc-800">
          {predictionHistory.slice(0, 6).map((record) => (
            <li key={record.id} className="rounded-xl border border-zinc-200 bg-white p-3">
              <p className="font-semibold text-zinc-950">{record.modelId}</p>
              <p className="font-medium text-zinc-800">{record.result.prediction_label}</p>
              <p className="text-xs font-medium text-zinc-600">
                {new Date(record.savedAt).toLocaleString()} | {(record.result.confidence * 100).toFixed(1)}%
              </p>
            </li>
          ))}
          {predictionHistory.length === 0 ? <li>No saved predictions yet.</li> : null}
        </ul>
      </aside>
    </div>
  );
}
