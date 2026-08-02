"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormStepperProps {
  steps: readonly string[];
  currentStep: number;
  onStepClick: (step: number) => void;
  ariaLabel: string;
  accent?: "primary" | "violet";
}

export default function FormStepper({
  steps,
  currentStep,
  onStepClick,
  ariaLabel,
  accent = "primary",
}: FormStepperProps) {
  return (
    <nav aria-label={ariaLabel} className="w-full">
      <ol className="flex items-start">
        {steps.map((label, index) => {
          const step = index + 1;
          const isCompleted = step < currentStep;
          const isCurrent = step === currentStep;
          const isClickable = isCompleted;

          return (
            <li
              key={label}
              className={cn(
                "relative flex flex-col items-center flex-1",
                index !== 0 &&
                  "before:absolute before:top-4 before:-left-1/2 before:h-0.5 before:w-full",
                isCompleted &&
                  (accent === "violet"
                    ? "before:bg-violet-500"
                    : "before:bg-primary"),
                !isCompleted && "before:bg-border"
              )}
            >
              <button
                type="button"
                onClick={() => isClickable && onStepClick(step)}
                disabled={!isClickable}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={`${label}${isCompleted ? " (completed)" : ""}`}
                className={cn(
                  "relative z-10 flex size-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isCurrent &&
                    (accent === "violet"
                      ? "border-violet-600 bg-violet-600 text-white"
                      : "border-primary bg-primary text-primary-foreground"),
                  isCompleted &&
                    (accent === "violet"
                      ? "border-violet-500 bg-violet-500/10 text-violet-600 hover:bg-violet-500/20"
                      : "border-primary bg-primary/10 text-primary hover:bg-primary/20"),
                  !isCurrent &&
                    !isCompleted &&
                    "border-border bg-card text-muted-foreground"
                )}
              >
                {isCompleted ? (
                  <Check className="size-3.5" aria-hidden="true" />
                ) : (
                  step
                )}
              </button>
              <span
                className={cn(
                  "mt-2 hidden px-1 text-center text-xs font-medium md:block",
                  isCurrent ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-center text-sm text-muted-foreground md:hidden">
        Step {currentStep} of {steps.length}: {steps[currentStep - 1]}
      </p>
    </nav>
  );
}
