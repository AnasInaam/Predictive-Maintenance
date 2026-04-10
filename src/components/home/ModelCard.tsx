import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ModelId } from "@/types";

interface ModelCardProps {
  modelId: ModelId;
  title: string;
  description: string;
  accuracy: number;
  sampleFeatures: string[];
}

export function ModelCard({ modelId, title, description, accuracy, sampleFeatures }: ModelCardProps) {
  return (
    <article className="rounded-3xl border border-zinc-200 bg-white/75 p-5 shadow-sm backdrop-blur-sm transition-transform hover:-translate-y-1">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zinc-900">{title}</h3>
        <span className="rounded-full bg-teal-100 px-2 py-1 text-xs font-bold text-teal-900">
          {(accuracy * 100).toFixed(1)}%
        </span>
      </div>
      <p className="text-sm text-zinc-600">{description}</p>
      <p className="mt-3 text-xs uppercase tracking-wide text-zinc-500">Sample features</p>
      <ul className="mt-2 flex flex-wrap gap-2 text-xs text-zinc-700">
        {sampleFeatures.map((feature) => (
          <li key={feature} className="rounded-full border border-zinc-300 bg-zinc-50 px-2 py-1">
            {feature}
          </li>
        ))}
      </ul>
      <Link
        href={`/predict/${modelId}`}
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:text-teal-600"
      >
        Open prediction flow
        <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  );
}
