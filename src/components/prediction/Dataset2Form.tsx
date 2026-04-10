"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { DATASET2_EXAMPLE, DATASET2_RANGES } from "@/lib/constants";
import { dataset2Schema } from "@/lib/validation";
import { Dataset2Input } from "@/types";

import { InputField } from "@/components/shared/InputField";
import { SelectField } from "@/components/shared/SelectField";

interface Dataset2FormProps {
  onSubmit: (data: Dataset2Input) => Promise<void>;
  onSimulationChange?: (running: boolean) => void;
}

const initialValues: Dataset2Input = {
  temperature: 300,
  air_temperature: 290,
  rotational_speed: 1200,
  torque: 40,
  tool_wear: 40,
  equipment_type: "L",
};

const DATASET2_SIM_RANGES = {
  temperature: { min: -50, max: 600, step: 0.1 },
  air_temperature: { min: -50, max: 200, step: 0.1 },
  rotational_speed: DATASET2_RANGES.rotational_speed,
  torque: DATASET2_RANGES.torque,
  tool_wear: DATASET2_RANGES.tool_wear,
};

const simulationOrder: Array<
  keyof Pick<
    Dataset2Input,
    "temperature" | "air_temperature" | "rotational_speed" | "torque" | "tool_wear"
  >
> = ["temperature", "air_temperature", "rotational_speed", "torque", "tool_wear"];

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

export function Dataset2Form({ onSubmit, onSimulationChange }: Dataset2FormProps) {
  const [form, setForm] = useState<Dataset2Input>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [simulationMode, setSimulationMode] = useState(false);
  const simulationPendingRef = useRef(false);

  function setField<K extends keyof Dataset2Input>(field: K, value: Dataset2Input[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsed = dataset2Schema.safeParse(form);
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
        const nextValues: Dataset2Input = { ...prev };

        simulationOrder.forEach((key) => {
          const range = DATASET2_SIM_RANGES[key];
          nextValues[key] = randomizeValue(prev[key], range.min, range.max, range.step ?? 0.1);
        });

        if (Math.random() > 0.7) {
          nextValues.equipment_type = prev.equipment_type === "L" ? "M" : "L";
        }

        const parsed = dataset2Schema.safeParse(nextValues);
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
          label="Process Temperature"
          value={form.temperature}
          min={-50}
          max={600}
          unit="degC"
          step={0.1}
          onChange={(value) => setField("temperature", value)}
          error={errors.temperature}
        />
        <InputField
          id="air_temperature"
          label="Air Temperature"
          value={form.air_temperature}
          min={-50}
          max={200}
          unit="degC"
          step={0.1}
          onChange={(value) => setField("air_temperature", value)}
          error={errors.air_temperature}
        />
        <InputField
          id="rotational_speed"
          label="Rotational Speed"
          value={form.rotational_speed}
          {...DATASET2_RANGES.rotational_speed}
          onChange={(value) => setField("rotational_speed", value)}
          error={errors.rotational_speed}
        />
        <InputField
          id="torque"
          label="Torque"
          value={form.torque}
          {...DATASET2_RANGES.torque}
          onChange={(value) => setField("torque", value)}
          error={errors.torque}
        />
        <InputField
          id="tool_wear"
          label="Tool Wear"
          value={form.tool_wear}
          {...DATASET2_RANGES.tool_wear}
          onChange={(value) => setField("tool_wear", value)}
          error={errors.tool_wear}
        />
        <SelectField
          id="equipment_type"
          label="Equipment Type"
          value={form.equipment_type}
          onChange={(value) => setField("equipment_type", value as Dataset2Input["equipment_type"])}
          error={errors.equipment_type}
          options={[
            { label: "L (Light-duty)", value: "L" },
            { label: "M (Medium-duty)", value: "M" },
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
            setForm(DATASET2_EXAMPLE);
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
