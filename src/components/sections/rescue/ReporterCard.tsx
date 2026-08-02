import { User, Phone } from "lucide-react";
import type { RescueCase } from "@/types";

function maskPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const areaCode = digits.slice(-10, -7);
  return areaCode ? `(${areaCode}) ••• ••••` : phone;
}

interface ReporterCardProps {
  rescueCase: RescueCase;
}

export default function ReporterCard({ rescueCase }: ReporterCardProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Reported By
      </h2>
      <div className="mt-4 flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
          <User className="size-5 text-primary" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold">{rescueCase.reporter.name}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Phone className="size-3.5" aria-hidden="true" />
            {maskPhone(rescueCase.reporter.contactNumber)}
          </p>
        </div>
      </div>
      <p className="mt-4 rounded-lg bg-muted p-3 text-xs leading-relaxed text-muted-foreground">
        Contact details are masked for privacy. Responders can reach the
        reporter through the rescue coordination system.
      </p>
    </div>
  );
}
