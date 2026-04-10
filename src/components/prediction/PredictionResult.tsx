"use client";

import { AlertTriangle, Download, Save, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

import { downloadCsvFile } from "@/lib/utils";
import { Dataset1Input, Dataset2Input, ModelId, PredictionResponse } from "@/types";

interface PredictionResultProps {
  modelId: ModelId;
  result: PredictionResponse;
  onReset: () => void;
  onSave: () => void;
  input: Dataset1Input | Dataset2Input;
}

export function PredictionResult({ modelId, result, onReset, onSave, input }: PredictionResultProps) {
  const isFaulty = result.prediction === 1;
  const probabilityPercent = (result.failure_probability * 100).toFixed(1);

  function handleDownload() {
    downloadCsvFile(`prediction-${modelId}-${Date.now()}.csv`, [
      {
        modelId,
        prediction: result.prediction,
        predictionLabel: result.prediction_label,
        confidence: result.confidence,
        failureProbability: result.failure_probability,
        riskLevel: result.risk_level,
        timestamp: result.timestamp,
        topFactors: JSON.stringify(result.top_factors),
        suggestions: JSON.stringify(result.suggestions),
        ...input,
      },
    ]);
  }

  const riskStyles: Record<string, string> = {
    Low: "bg-emerald-100 text-emerald-900 border-emerald-300",
    Medium: "bg-amber-100 text-amber-900 border-amber-300",
    High: "bg-red-100 text-red-900 border-red-300",
  };

  return (
    <section
      aria-live="polite"
      className={`rounded-3xl border p-6 shadow-sm ${
        isFaulty ? "border-red-300 bg-red-50" : "border-emerald-300 bg-emerald-50"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-zinc-900">Prediction Result</h3>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
            isFaulty ? "bg-red-200 text-red-900" : "bg-emerald-200 text-emerald-900"
          }`}
        >
          {isFaulty ? "Faulty - Maintenance Required" : "Operational"}
        </span>
      </div>

      <dl className="mt-4 grid gap-3 text-sm text-zinc-800 sm:grid-cols-4">
        <div>
          <dt className="text-zinc-500">Prediction</dt>
          <dd className="font-semibold">{result.prediction_label}</dd>
        </div>
        <div>
          <dt className="text-zinc-500">Confidence</dt>
          <dd className="font-semibold">{(result.confidence * 100).toFixed(2)}%</dd>
        </div>
        <div>
          <dt className="text-zinc-500">Failure Probability</dt>
          <dd className="font-semibold">{probabilityPercent}%</dd>
        </div>
        <div>
          <dt className="text-zinc-500">Timestamp</dt>
          <dd className="font-semibold">{new Date(result.timestamp).toLocaleString()}</dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="text-sm font-semibold text-zinc-700">Risk Level</span>
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wide ${
            riskStyles[result.risk_level] ?? riskStyles.Medium
          }`}
        >
          <TrendingUp className="h-3.5 w-3.5" />
          {result.risk_level}
        </span>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-zinc-200 bg-white p-4">
          <h4 className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
            <ShieldCheck className="h-4 w-4 text-teal-700" />
            Why the model predicted this
          </h4>
          <ul className="mt-3 space-y-2">
            {(result.top_factors ?? []).slice(0, 3).map((factor) => (
              <li key={factor.feature} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                <p className="text-sm font-semibold text-zinc-900">{factor.feature}</p>
                <p className="mt-1 text-sm text-zinc-700">{factor.summary}</p>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-zinc-200 bg-white p-4">
          <h4 className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
            <Sparkles className="h-4 w-4 text-amber-600" />
            Recommended actions
          </h4>
          <ul className="mt-3 space-y-2">
            {(result.suggestions ?? []).map((suggestion) => (
              <li key={suggestion} className="inline-flex w-full items-start gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-600" />
                <span className="text-sm text-zinc-800">{suggestion}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onReset}
          className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
        >
          Make Another Prediction
        </button>
        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
        >
          <Download className="h-4 w-4" />
          Download Report
        </button>
        <button
          type="button"
          onClick={onSave}
          className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700"
        >
          <Save className="h-4 w-4" />
          Save to History
        </button>
      </div>
    </section>
  );
}
