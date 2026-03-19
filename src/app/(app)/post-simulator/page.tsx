import { SimulatorForm } from "@/components/simulator/simulator-form";
import { SimulationResult } from "@/components/simulator/simulation-result";
import { SectionHeading } from "@/components/ui/section-heading";

export default function PostSimulatorPage() {
  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Simulador"
        title="Teste uma ideia antes de publicar"
        description="Combine tema, formato e contexto do post para estimar alcance, engajamento e sinal de monetização."
      />

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SimulatorForm />
        <SimulationResult />
      </div>
    </div>
  );
}
