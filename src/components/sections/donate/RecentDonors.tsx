import { Users } from "lucide-react";
import RecentDonorCard from "@/components/sections/donate/RecentDonorCard";
import type { DonationCampaign } from "@/types";

interface RecentDonorsProps {
  campaign: DonationCampaign;
}

export default function RecentDonors({ campaign }: RecentDonorsProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <Users className="size-4" aria-hidden="true" />
        Recent Donors
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Join {campaign.supportersCount} supporters who have already given to
        this campaign.
      </p>
      <ul className="mt-5 space-y-3">
        {campaign.recentDonors.map((donor) => (
          <RecentDonorCard key={donor.id} donor={donor} />
        ))}
      </ul>
    </div>
  );
}
