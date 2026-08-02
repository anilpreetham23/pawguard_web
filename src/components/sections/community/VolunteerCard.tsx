import Link from "next/link";
import {
  Briefcase,
  Check,
  MapPin,
  UsersRound,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toneClasses } from "@/components/sections/community/tones";
import type { VolunteerOpportunity } from "@/types";

interface VolunteerCardProps {
  opportunity: VolunteerOpportunity;
}

export default function VolunteerCard({
  opportunity,
}: VolunteerCardProps) {
  return (
    <article className="group flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-xl text-2xl",
            toneClasses[opportunity.tone] ?? "bg-muted"
          )}
          aria-hidden="true"
        >
          {opportunity.emoji}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-[11px] font-medium text-violet-700">
          <UsersRound className="size-3" aria-hidden="true" />
          {opportunity.openings} open
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold">{opportunity.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {opportunity.description}
      </p>

      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        <li className="flex items-center gap-2">
          <Briefcase className="size-4 shrink-0 text-violet-600" aria-hidden="true" />
          {opportunity.commitment}
        </li>
        <li className="flex items-center gap-2">
          <MapPin className="size-4 shrink-0 text-violet-600" aria-hidden="true" />
          <span className="line-clamp-1">
            {opportunity.locations.join(", ")}
          </span>
        </li>
      </ul>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {opportunity.skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
          >
            <Check className="size-3 text-emerald-600" aria-hidden="true" />
            {skill}
          </span>
        ))}
      </div>

      <Link
        href="/community/volunteer"
        className={cn(
          buttonVariants({ variant: "default", size: "lg" }),
          "mt-5 h-10 w-full bg-violet-600 text-white hover:bg-violet-500"
        )}
      >
        Apply to Volunteer
      </Link>
    </article>
  );
}
