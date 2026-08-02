import { ShieldCheck, HeartPulse, AlertCircle } from "lucide-react";
import { vaccinationLabels } from "@/constants/adoption";
import type { Pet } from "@/types";

interface PetHealthProps {
  pet: Pet;
}

function vaccinationTone(status: string) {
  switch (status) {
    case "up-to-date":
      return "text-emerald-600 bg-emerald-50 border-emerald-100";
    case "partial":
      return "text-amber-600 bg-amber-50 border-amber-100";
    default:
      return "text-red-600 bg-red-50 border-red-100";
  }
}

export default function PetHealth({ pet }: PetHealthProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <div className="flex items-center gap-2">
        <HeartPulse className="size-5 text-primary" aria-hidden="true" />
        <h2 className="text-lg font-semibold">Health Information</h2>
      </div>

      <div className="mt-5 space-y-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="size-5 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium">Vaccination Status</p>
            <span
              className={`mt-1 inline-block rounded-full border px-3 py-0.5 text-xs font-semibold ${vaccinationTone(
                pet.vaccinationStatus
              )}`}
            >
              {vaccinationLabels[pet.vaccinationStatus]}
            </span>
          </div>
        </div>

        <div className="border-t pt-4">
          <p className="text-sm font-medium">Medical History</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {pet.medicalHistory}
          </p>
        </div>

        {pet.specialNeeds.length > 0 && (
          <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="size-4 text-amber-600" aria-hidden="true" />
              <p className="text-sm font-medium text-amber-700">Special Needs</p>
            </div>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-amber-700">
              {pet.specialNeeds.map((need) => (
                <li key={need}>{need}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
