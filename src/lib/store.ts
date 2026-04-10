import { create } from "zustand";

import { ModelId, PredictionRecord } from "@/types";

interface PredictionState {
  selectedModel: ModelId | null;
  predictionHistory: PredictionRecord[];
  isLoading: boolean;
  setModel: (model: ModelId) => void;
  setLoading: (value: boolean) => void;
  addPrediction: (prediction: PredictionRecord) => void;
  clearHistory: () => void;
}

export const usePredictionStore = create<PredictionState>((set) => ({
  selectedModel: null,
  predictionHistory: [],
  isLoading: false,
  setModel: (model) => set({ selectedModel: model }),
  setLoading: (value) => set({ isLoading: value }),
  addPrediction: (prediction) =>
    set((state) => ({ predictionHistory: [prediction, ...state.predictionHistory].slice(0, 50) })),
  clearHistory: () => set({ predictionHistory: [] }),
}));
