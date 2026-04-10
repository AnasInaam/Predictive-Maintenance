import Link from "next/link";

import { MODEL_ACCURACY } from "@/lib/constants";

export default function ModelsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <section className="space-y-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">Model Comparison</h1>
        <p className="max-w-3xl leading-relaxed text-zinc-800">
          Choose between environmental sensor monitoring and mechanical performance analysis based
          on your equipment category and available telemetry.
        </p>
      </section>

      <section className="mt-8 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-zinc-100 text-zinc-900">
            <tr>
              <th className="px-5 py-4 text-sm font-bold">Attribute</th>
              <th className="px-5 py-4 text-sm font-bold">Dataset 1</th>
              <th className="px-5 py-4 text-sm font-bold">Dataset 2</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-zinc-200 bg-white">
              <td className="px-5 py-4 font-semibold text-zinc-900">Focus</td>
              <td className="px-5 py-4 text-zinc-800">Environmental Sensor Monitoring</td>
              <td className="px-5 py-4 text-zinc-800">Mechanical Performance Analysis</td>
            </tr>
            <tr className="border-t border-zinc-200 bg-zinc-50/70">
              <td className="px-5 py-4 font-semibold text-zinc-900">Algorithm</td>
              <td className="px-5 py-4 text-zinc-800">SVM (RBF kernel)</td>
              <td className="px-5 py-4 text-zinc-800">Random Forest Classifier</td>
            </tr>
            <tr className="border-t border-zinc-200 bg-white">
              <td className="px-5 py-4 font-semibold text-zinc-900">Accuracy</td>
              <td className="px-5 py-4 font-semibold text-zinc-900">{(MODEL_ACCURACY.dataset1 * 100).toFixed(1)}%</td>
              <td className="px-5 py-4 font-semibold text-zinc-900">{(MODEL_ACCURACY.dataset2 * 100).toFixed(1)}%</td>
            </tr>
            <tr className="border-t border-zinc-200 bg-zinc-50/70">
              <td className="px-5 py-4 font-semibold text-zinc-900">Key Features</td>
              <td className="px-5 py-4 text-zinc-800">Temperature, Pressure, Vibration, Humidity, Type, Location</td>
              <td className="px-5 py-4 text-zinc-800">
                Process Temp, Air Temp, RPM, Torque, Tool Wear, Equipment Type
              </td>
            </tr>
            <tr className="border-t border-zinc-200 bg-white">
              <td className="px-5 py-4 font-semibold text-zinc-900">Best for</td>
              <td className="px-5 py-4 text-zinc-800">Pumps, Turbines, HVAC equipment</td>
              <td className="px-5 py-4 text-zinc-800">CNC lines, motors, rotating machinery</td>
            </tr>
          </tbody>
        </table>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link
          href="/predict/dataset1"
          className="rounded-2xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-600"
        >
          Launch Dataset 1 Prediction
        </Link>
        <Link
          href="/predict/dataset2"
          className="rounded-2xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100"
        >
          Launch Dataset 2 Prediction
        </Link>
      </section>
    </main>
  );
}
