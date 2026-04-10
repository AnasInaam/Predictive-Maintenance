import { fireEvent, render, screen } from "@testing-library/react";

import { PredictionResult } from "@/components/prediction/PredictionResult";

describe("PredictionResult", () => {
  it("renders prediction state and action buttons", () => {
    const onReset = jest.fn();
    const onSave = jest.fn();

    render(
      <PredictionResult
        modelId="dataset1"
        result={{
          success: true,
          prediction: 0,
          prediction_label: "Operational",
          confidence: 0.87,
          failure_probability: 0.13,
          risk_level: "Low",
          top_factors: [
            {
              feature: "Temperature",
              contribution: 45,
              summary: "High temperature contributed 45% to failure risk.",
            },
          ],
          suggestions: ["Current readings are stable. Continue routine preventive checks."],
          timestamp: "2026-04-10T12:00:00Z",
          model_version: "1.0.0",
        }}
        onReset={onReset}
        onSave={onSave}
        input={{ temperature: 75.5 }}
      />
    );

    expect(screen.getByText("Prediction Result")).toBeInTheDocument();
    expect(screen.getAllByText("Operational").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "Make Another Prediction" }));
    expect(onReset).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /Save to History/i }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });
});
