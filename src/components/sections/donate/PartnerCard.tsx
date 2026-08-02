import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PartnerNGO } from "@/types";

const toneClasses: Record<string, string> = {
  amber: "bg-amber-100 text-amber-700",
  sky: "bg-sky-100 text-sky-700",
  teal: "bg-teal-100 text-teal-700",
  violet: "bg-violet-100 text-violet-700",
  rose: "bg-rose-100 text-rose-700",
  emerald: "bg-emerald-100 text-emerald-700",
};

interface PartnerCardProps {
  partner: PartnerNGO;
}

export default function PartnerCard({ partner }: PartnerCardProps) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
      <span
        className={cn(
          "flex size-14 shrink-0 items-center justify-center rounded-full text-lg font-bold",
          toneClasses[partner.tone] ?? "bg-primary/10 text-primary"
        )}
        aria-hidden="true"
      >
        {partner.initials}
      </span>
      <div className="min-w-0">
        <h3 className="font-semibold">{partner.name}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{partner.location}</p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {partner.description}
        </p>
        <a
          href={partner.website}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/70 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 rounded"
        >
          Visit website
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
