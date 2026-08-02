import { Award, MapPin, Phone } from "lucide-react";
import RescueImage from "@/components/sections/rescue/RescueImage";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { RescueVolunteer } from "@/types";

interface VolunteerCardProps {
  volunteer: RescueVolunteer;
}

export default function VolunteerCard({ volunteer }: VolunteerCardProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Assigned Volunteer
      </h2>
      <div className="mt-4 flex items-center gap-3">
        <RescueImage
          tone={volunteer.tone}
          emoji={volunteer.emoji}
          label={`${volunteer.name}, assigned volunteer`}
          className="size-12 rounded-full"
          emojiClassName="text-2xl"
        />
        <div>
          <p className="text-sm font-semibold">{volunteer.name}</p>
          <p className="text-xs text-muted-foreground">{volunteer.role}</p>
        </div>
      </div>

      <dl className="mt-4 space-y-2.5 text-sm">
        <div className="flex items-center gap-2.5 text-muted-foreground">
          <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {volunteer.location}
        </div>
        <div className="flex items-center gap-2.5 text-muted-foreground">
          <Award className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {volunteer.rescuesCompleted} rescues completed
        </div>
        <div className="flex items-center gap-2.5 text-muted-foreground">
          <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <a
            href={`tel:${volunteer.phone.replace(/[^+\d]/g, "")}`}
            className="transition-colors hover:text-foreground"
          >
            {volunteer.phone}
          </a>
        </div>
      </dl>

      <a
        href={`tel:${volunteer.phone.replace(/[^+\d]/g, "")}`}
        className={cn(
          buttonVariants({ variant: "default", size: "lg" }),
          "mt-5 h-10 w-full px-4"
        )}
      >
        <Phone className="size-4" aria-hidden="true" />
        Call Volunteer
      </a>
    </div>
  );
}
