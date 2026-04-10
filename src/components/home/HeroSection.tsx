import Link from "next/link";
import { ArrowRight, ShieldCheck, TrendingUp, Wrench } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-zinc-200 bg-gradient-to-br from-sky-100 via-white to-teal-100 p-7 shadow-sm sm:p-10">
      <div className="absolute inset-0 bg-white/58" />
      <div className="absolute -top-24 -right-16 h-56 w-56 rounded-full bg-sky-300/25 blur-2xl" />
      <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-teal-300/25 blur-2xl" />

      <div className="relative z-10 max-w-3xl space-y-5">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-zinc-950 sm:text-5xl md:text-6xl">
          Predictive Maintenance System
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-800 sm:text-lg">
          Reduce downtime with industrial IoT + machine learning fault prediction. Choose your model,
          evaluate sensor data, and trigger maintenance before critical failures happen.
        </p>

        <div className="grid gap-3 text-sm text-zinc-800 sm:grid-cols-3">
          <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-3 py-2.5 font-medium">
            <Wrench className="h-4 w-4 text-teal-700" />
            Proactive alerts
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-3 py-2.5 font-medium">
            <TrendingUp className="h-4 w-4 text-teal-700" />
            Cost savings
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-3 py-2.5 font-medium">
            <ShieldCheck className="h-4 w-4 text-teal-700" />
            Reliability gains
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/predict/dataset1"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-600"
          >
            Start Predicting
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/models"
            className="inline-flex items-center rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100"
          >
            Compare Models
          </Link>
        </div>
      </div>
    </section>
  );
}
