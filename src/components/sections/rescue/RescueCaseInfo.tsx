import { FileText, PawPrint } from "lucide-react";
import {
  conditionLabels,
  rescueAnimalTypeLabels,
} from "@/constants/rescue";
import type { RescueCase } from "@/types";

interface RescueCaseInfoProps {
  rescueCase: RescueCase;
}

export default function RescueCaseInfo({ rescueCase }: RescueCaseInfoProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="text-lg font-semibold">Animal Information</h2>

      <dl className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Animal Type</dt>
          <dd className="mt-0.5 flex items-center gap-1.5 text-sm font-medium">
            <PawPrint className="size-4 text-primary" aria-hidden="true" />
            {rescueAnimalTypeLabels[rescueCase.animalType]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Breed</dt>
          <dd className="mt-0.5 text-sm font-medium">{rescueCase.breed}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Condition</dt>
          <dd className="mt-0.5 text-sm font-medium">
            {conditionLabels[rescueCase.condition]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Number of Animals</dt>
          <dd className="mt-0.5 text-sm font-medium">
            {rescueCase.numberOfAnimals}
          </dd>
        </div>
      </dl>

      <div className="mt-6 border-t pt-6">
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          <FileText className="size-4" aria-hidden="true" />
          Situation Details
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {rescueCase.description}
        </p>
      </div>
    </div>
  );
}
