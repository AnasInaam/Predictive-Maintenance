import { ModelId } from "@/types";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api/v1";

export const MODEL_LABELS: Record<ModelId, string> = {
  dataset1: "Environmental Sensor Analysis",
  dataset2: "Mechanical Performance Analysis",
};

export const MODEL_ACCURACY: Record<ModelId, number> = {
  dataset1: 0.94,
  dataset2: 0.96,
};

export const DATASET1_EXAMPLE = {
  temperature: 75.5,
  pressure: 250,
  vibration: 45.2,
  humidity: 60,
  equipment_type: "Pump" as const,
  location: "Chicago" as const,
};

export const DATASET2_EXAMPLE = {
  temperature: 310.5,
  air_temperature: 298.2,
  rotational_speed: 1500,
  torque: 45.6,
  tool_wear: 120,
  equipment_type: "M" as const,
};

export const DATASET1_RANGES = {
  temperature: { min: -20, max: 150, step: 0.1, unit: "degC" },
  pressure: { min: 0, max: 500, step: 0.1, unit: "PSI" },
  vibration: { min: 0, max: 100, step: 0.1, unit: "Hz" },
  humidity: { min: 0, max: 100, step: 0.1, unit: "%" },
};

export const DATASET2_RANGES = {
  rotational_speed: { min: 0, max: 3000, step: 1, unit: "RPM" },
  torque: { min: 0, max: 100, step: 0.1, unit: "Nm" },
  tool_wear: { min: 0, max: 500, step: 1, unit: "minutes" },
};
