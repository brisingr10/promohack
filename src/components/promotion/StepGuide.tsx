import { ExecutionStep } from "@/types/promotion";
import { Lightbulb } from "lucide-react";

interface StepGuideProps {
  steps: ExecutionStep[];
}

export function StepGuide({ steps }: StepGuideProps) {
  return (
    <div className="space-y-4">
      {steps.map((step, index) => (
        <div key={step.step} className="flex gap-4">
          {/* Step number */}
          <div className="flex flex-col items-center">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
              {step.step}
            </div>
            {index < steps.length - 1 && (
              <div className="mt-2 h-full w-px bg-border" />
            )}
          </div>

          {/* Content */}
          <div className="pb-4">
            <h4 className="font-semibold text-foreground">{step.title}</h4>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
              {step.description}
            </p>
            {step.tip && (
              <div className="mt-2 flex items-start gap-2 rounded-lg bg-blue-50 p-3">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <p className="text-sm text-blue-700">{step.tip}</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
