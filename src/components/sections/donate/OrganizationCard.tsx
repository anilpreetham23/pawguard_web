import { Building2, ShieldCheck } from "lucide-react";
import type { DonationCampaign } from "@/types";

interface OrganizationCardProps {
  campaign: DonationCampaign;
}

export default function OrganizationCard({
  campaign,
}: OrganizationCardProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Organization
      </h2>
      <div className="mt-4 flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <Building2 className="size-6" aria-hidden="true" />
        </span>
        <div>
          <p className="font-semibold">{campaign.organization}</p>
          <p className="text-xs text-muted-foreground">{campaign.location}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {campaign.organizationDescription}
      </p>
      <p className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
        <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        Verified organization — reviewed and vetted by the PawGuard team.
      </p>
    </div>
  );
}
