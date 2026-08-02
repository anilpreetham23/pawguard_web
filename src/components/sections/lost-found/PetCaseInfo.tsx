import { Calendar, Clock, FileText, MapPin, UserRound } from "lucide-react";
import type { LostFoundCase } from "@/types";

interface PetCaseInfoProps {
  pet: LostFoundCase;
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="mt-0.5 text-sm font-medium">{value || "—"}</dd>
      </div>
    </div>
  );
}

export default function PetCaseInfo({ pet }: PetCaseInfoProps) {
  const isLost = pet.kind === "lost";

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Case Details
      </h2>
      <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <InfoRow
          icon={<UserRound className="size-4" aria-hidden="true" />}
          label="Case Number"
          value={pet.caseNumber}
        />
        <InfoRow
          icon={<FileText className="size-4" aria-hidden="true" />}
          label="Breed"
          value={pet.breed}
        />
        <InfoRow
          icon={<Calendar className="size-4" aria-hidden="true" />}
          label={isLost ? "Last Seen Date" : "Found Date"}
          value={pet.date}
        />
        <InfoRow
          icon={<Clock className="size-4" aria-hidden="true" />}
          label={isLost ? "Last Seen Time" : "Found Time"}
          value={pet.time}
        />
        <InfoRow
          icon={<MapPin className="size-4" aria-hidden="true" />}
          label="Color / Markings"
          value={pet.color}
        />
        <InfoRow
          icon={<MapPin className="size-4" aria-hidden="true" />}
          label="Distinctive Marks"
          value={pet.distinctiveMarks}
        />
      </dl>
    </div>
  );
}
