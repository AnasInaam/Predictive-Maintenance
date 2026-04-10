import Link from "next/link";
import { ArrowRight, ShieldCheck, TrendingUp, Wrench } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-zinc-300/70 bg-gradient-to-br from-amber-100 via-orange-50 to-cyan-100 p-8 shadow-sm sm:p-10">
      <div className="absolute -top-24 -right-16 h-56 w-56 rounded-full bg-orange-300/30 blur-2xl" />
      <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-cyan-300/30 blur-2xl" />

      <div className="relative z-10 max-w-3xl space-y-5">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-zinc-900 sm:text-5xl">
          Predictive Maintenance System
        </h1>
        <p className="text-base text-zinc-700 sm:text-lg">
          Reduce downtime with industrial IoT + machine learning fault prediction. Choose your model,
          evaluate sensor data, and trigger maintenance before critical failures happen.
        </p>

        <div className="grid gap-3 text-sm text-zinc-700 sm:grid-cols-3">
          <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-300/70 bg-white/70 px-3 py-2">
            <Wrench className="h-4 w-4 text-teal-700" />
            Proactive alerts
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-300/70 bg-white/70 px-3 py-2">
            <TrendingUp className="h-4 w-4 text-teal-700" />
            Cost savings
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-300/70 bg-white/70 px-3 py-2">
            <ShieldCheck className="h-4 w-4 text-teal-700" />
            Reliability gains
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/predict/dataset1"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700"
          >
            Start Predicting
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/models"
            className="inline-flex items-center rounded-xl border border-zinc-300 bg-white/80 px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-white"
          >
            Compare Models
          </Link>
        </div>
      </div>
    </section>
  );
}
