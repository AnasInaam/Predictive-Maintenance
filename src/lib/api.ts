import axios from "axios";

import { API_BASE_URL } from "@/lib/constants";
import {
  Dataset1Input,
  Dataset2Input,
  HealthResponse,
  ModelsInfoResponse,
  PredictionResponse,
} from "@/types";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data) {
      return Promise.reject(error.response.data);
    }

    return Promise.reject({
      success: false,
      error: "Network error. Please check backend connectivity.",
    });
  }
);

export async function predictDataset1(data: Dataset1Input): Promise<PredictionResponse> {
  const response = await api.post<PredictionResponse>("/predict/dataset1", data);
  return response.data;
}

export async function predictDataset2(data: Dataset2Input): Promise<PredictionResponse> {
  const response = await api.post<PredictionResponse>("/predict/dataset2", data);
  return response.data;
}

export async function getHealth(): Promise<HealthResponse> {
  const response = await api.get<HealthResponse>("/health");
  return response.data;
}

export async function getModelsInfo(): Promise<ModelsInfoResponse> {
  const response = await api.get<ModelsInfoResponse>("/models/info");
  return response.data;
}
