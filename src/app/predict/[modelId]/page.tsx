import { notFound } from "next/navigation";

import { PredictionClient } from "@/components/prediction/PredictionClient";
import { ModelId } from "@/types";

interface PredictionPageProps {
  params: Promise<{ modelId: string }>;
}

function isModelId(value: string): value is ModelId {
  return value === "dataset1" || value === "dataset2";
}

export default async function PredictionPage({ params }: PredictionPageProps) {
  const { modelId } = await params;

  if (!isModelId(modelId)) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <PredictionClient modelId={modelId} />
    </main>
  );
}
