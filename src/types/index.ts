export type ModelId = "dataset1" | "dataset2";

export interface Dataset1Input {
  temperature: number;
  pressure: number;
  vibration: number;
  humidity: number;
  equipment_type: "Pump" | "Turbine";
  location: "Chicago" | "Houston" | "New York" | "San Francisco";
}

export interface Dataset2Input {
  temperature: number;
  air_temperature: number;
  rotational_speed: number;
  torque: number;
  tool_wear: number;
  equipment_type: "L" | "M";
}

export interface FeatureContribution {
  feature: string;
  contribution: number;
  summary: string;
}

export type RiskLevel = "Low" | "Medium" | "High";

export interface PredictionResponse {
  success: boolean;
  prediction: number;
  prediction_label: string;
  confidence: number;
  failure_probability: number;
  risk_level: RiskLevel;
  top_factors: FeatureContribution[];
  suggestions: string[];
  timestamp: string;
  model_version: string;
  error?: string;
  field?: string;
}

export interface ModelInfo {
  algorithm: string;
  accuracy: number;
  features: string[];
  last_trained: string;
  use_cases: string[];
}

export interface ModelsInfoResponse {
  dataset1: ModelInfo;
  dataset2: ModelInfo;
}

export interface HealthResponse {
  status: "healthy" | "degraded" | "down";
  models_loaded: string[];
  uptime: number;
}

export interface PredictionRecord {
  id: string;
  modelId: ModelId;
  input: Dataset1Input | Dataset2Input;
  result: PredictionResponse;
  savedAt: string;
}
