import { HeroSection } from "@/components/home/HeroSection";
import { ModelCard } from "@/components/home/ModelCard";
import { StatsDisplay } from "@/components/home/StatsDisplay";
import { MODEL_ACCURACY } from "@/lib/constants";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6">
      <HeroSection />

      <StatsDisplay />

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-zinc-900">Model Selection</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <ModelCard
            modelId="dataset1"
            title="Environmental Sensor Analysis"
            description="Monitors ambient conditions that affect machine health in industrial environments."
            accuracy={MODEL_ACCURACY.dataset1}
            sampleFeatures={["Temperature", "Pressure", "Vibration", "Humidity"]}
          />
          <ModelCard
            modelId="dataset2"
            title="Mechanical Performance Analysis"
            description="Evaluates mechanical load and wear indicators for rotating systems and machine tools."
            accuracy={MODEL_ACCURACY.dataset2}
            sampleFeatures={["RPM", "Torque", "Tool Wear", "Air Temperature"]}
          />
        </div>
      </section>
    </main>
  );
}
