"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { DATASET1_EXAMPLE, DATASET1_RANGES } from "@/lib/constants";
import { dataset1Schema } from "@/lib/validation";
import { Dataset1Input } from "@/types";

import { InputField } from "@/components/shared/InputField";
import { SelectField } from "@/components/shared/SelectField";

interface Dataset1FormProps {
  onSubmit: (data: Dataset1Input) => Promise<void>;
  onSimulationChange?: (running: boolean) => void;
}

const initialValues: Dataset1Input = {
  temperature: 30,
  pressure: 100,
  vibration: 10,
  humidity: 50,
  equipment_type: "Pump",
  location: "Chicago",
};

const simulationOrder: Array<keyof Pick<Dataset1Input, "temperature" | "pressure" | "vibration" | "humidity">> = [
  "temperature",
  "pressure",
  "vibration",
  "humidity",
];

function getDecimals(step: number) {
  const stepText = String(step);
  if (!stepText.includes(".")) {
    return 0;
  }
  return stepText.split(".")[1].length;
}

function randomizeValue(value: number, min: number, max: number, step: number) {
  const span = max - min;
  const jitter = (Math.random() - 0.5) * span * 0.08;
  const nextRaw = Math.min(max, Math.max(min, value + jitter));
  const rounded = Math.round(nextRaw / step) * step;
  return Number(rounded.toFixed(getDecimals(step)));
}

export function Dataset1Form({ onSubmit, onSimulationChange }: Dataset1FormProps) {
  const [form, setForm] = useState<Dataset1Input>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [simulationMode, setSimulationMode] = useState(false);
  const simulationPendingRef = useRef(false);

  function setField<K extends keyof Dataset1Input>(field: K, value: Dataset1Input[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsed = dataset1Schema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const path = issue.path[0];
        if (typeof path === "string") {
          nextErrors[path] = issue.message;
        }
      });
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    await onSubmit(parsed.data);
  }

  useEffect(() => {
    onSimulationChange?.(simulationMode);
  }, [onSimulationChange, simulationMode]);

  useEffect(() => {
    if (!simulationMode) {
      return;
    }

    const timerId = window.setInterval(() => {
      setForm((prev) => {
        const nextValues: Dataset1Input = { ...prev };

        simulationOrder.forEach((key) => {
          const range = DATASET1_RANGES[key];
          nextValues[key] = randomizeValue(prev[key], range.min, range.max, range.step ?? 0.1);
        });

        if (Math.random() > 0.72) {
          nextValues.equipment_type = prev.equipment_type === "Pump" ? "Turbine" : "Pump";
        }

        if (Math.random() > 0.7) {
          const locations: Dataset1Input["location"][] = [
            "Chicago",
            "Houston",
            "New York",
            "San Francisco",
          ];
          nextValues.location = locations[Math.floor(Math.random() * locations.length)];
        }

        const parsed = dataset1Schema.safeParse(nextValues);
        if (parsed.success && !simulationPendingRef.current) {
          simulationPendingRef.current = true;
          setErrors({});
          void onSubmit(parsed.data).finally(() => {
            simulationPendingRef.current = false;
          });
        }

        return nextValues;
      });
    }, 1800);

    return () => {
      window.clearInterval(timerId);
      simulationPendingRef.current = false;
    };
  }, [onSubmit, simulationMode]);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <InputField
          id="temperature"
          label="Temperature"
          value={form.temperature}
          {...DATASET1_RANGES.temperature}
          onChange={(value) => setField("temperature", value)}
          error={errors.temperature}
        />
        <InputField
          id="pressure"
          label="Pressure"
          value={form.pressure}
          {...DATASET1_RANGES.pressure}
          onChange={(value) => setField("pressure", value)}
          error={errors.pressure}
        />
        <InputField
          id="vibration"
          label="Vibration"
          value={form.vibration}
          {...DATASET1_RANGES.vibration}
          onChange={(value) => setField("vibration", value)}
          error={errors.vibration}
        />
        <InputField
          id="humidity"
          label="Humidity"
          value={form.humidity}
          {...DATASET1_RANGES.humidity}
          onChange={(value) => setField("humidity", value)}
          error={errors.humidity}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <SelectField
          id="equipment_type"
          label="Equipment Type"
          value={form.equipment_type}
          onChange={(value) => setField("equipment_type", value as Dataset1Input["equipment_type"])}
          error={errors.equipment_type}
          options={[
            { label: "Pump", value: "Pump" },
            { label: "Turbine", value: "Turbine" },
          ]}
        />
        <SelectField
          id="location"
          label="Location"
          value={form.location}
          onChange={(value) => setField("location", value as Dataset1Input["location"])}
          error={errors.location}
          options={[
            { label: "Chicago", value: "Chicago" },
            { label: "Houston", value: "Houston" },
            { label: "New York", value: "New York" },
            { label: "San Francisco", value: "San Francisco" },
          ]}
        />
      </div>

      <div className="flex flex-wrap gap-3 pt-1">
        <button
          type="submit"
          className="rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-600"
        >
          Predict
        </button>
        <button
          type="button"
          onClick={() => {
            setForm(initialValues);
            setErrors({});
          }}
          className="rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={() => {
            setForm(DATASET1_EXAMPLE);
            setErrors({});
          }}
          className="rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100"
        >
          Use Example Values
        </button>
        <button
          type="button"
          onClick={() => setSimulationMode((prev) => !prev)}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
            simulationMode
              ? "border border-amber-300 bg-amber-100 text-amber-900 hover:bg-amber-200"
              : "border border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100"
          }`}
        >
          {simulationMode ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {simulationMode ? "Stop Simulation" : "Start Simulation"}
        </button>
      </div>

      <p className="text-sm font-medium text-zinc-700">
        Live simulation mode updates values automatically and runs prediction every ~2 seconds.
      </p>
    </form>
  );
}
