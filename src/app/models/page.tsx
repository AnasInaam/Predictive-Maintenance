import Link from "next/link";

import { MODEL_ACCURACY } from "@/lib/constants";

export default function ModelsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold text-zinc-900">Model Comparison</h1>
        <p className="max-w-3xl text-zinc-700">
          Choose between environmental sensor monitoring and mechanical performance analysis based
          on your equipment category and available telemetry.
        </p>
      </section>

      <section className="mt-8 overflow-hidden rounded-3xl border border-zinc-200 bg-white/80 shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-100 text-zinc-700">
            <tr>
              <th className="px-4 py-3">Attribute</th>
              <th className="px-4 py-3">Dataset 1</th>
              <th className="px-4 py-3">Dataset 2</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-zinc-200">
              <td className="px-4 py-3 font-semibold">Focus</td>
              <td className="px-4 py-3">Environmental Sensor Monitoring</td>
              <td className="px-4 py-3">Mechanical Performance Analysis</td>
            </tr>
            <tr className="border-t border-zinc-200">
              <td className="px-4 py-3 font-semibold">Algorithm</td>
              <td className="px-4 py-3">SVM (RBF kernel)</td>
              <td className="px-4 py-3">Random Forest Classifier</td>
            </tr>
            <tr className="border-t border-zinc-200">
              <td className="px-4 py-3 font-semibold">Accuracy</td>
              <td className="px-4 py-3">{(MODEL_ACCURACY.dataset1 * 100).toFixed(1)}%</td>
              <td className="px-4 py-3">{(MODEL_ACCURACY.dataset2 * 100).toFixed(1)}%</td>
            </tr>
            <tr className="border-t border-zinc-200">
              <td className="px-4 py-3 font-semibold">Key Features</td>
              <td className="px-4 py-3">Temperature, Pressure, Vibration, Humidity, Type, Location</td>
              <td className="px-4 py-3">
                Process Temp, Air Temp, RPM, Torque, Tool Wear, Equipment Type
              </td>
            </tr>
            <tr className="border-t border-zinc-200">
              <td className="px-4 py-3 font-semibold">Best for</td>
              <td className="px-4 py-3">Pumps, Turbines, HVAC equipment</td>
              <td className="px-4 py-3">CNC lines, motors, rotating machinery</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link
          href="/predict/dataset1"
          className="rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
        >
          Launch Dataset 1 Prediction
        </Link>
        <Link
          href="/predict/dataset2"
          className="rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
        >
          Launch Dataset 2 Prediction
        </Link>
      </section>
    </main>
  );
}
