import Link from "next/link";
import { ArrowRight, Megaphone, Users } from "lucide-react";
import Container from "@/components/layout/container";
import { cn } from "@/lib/utils";
import { awarenessCampaigns } from "@/constants/community";
import { toneClasses, toneBarClasses } from "@/components/sections/community/tones";
import type { AwarenessCampaign } from "@/types";

function AwarenessCampaignCard({
  campaign,
}: {
  campaign: AwarenessCampaign;
}) {
  return (
    <article className="group flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-xl text-2xl",
            toneClasses[campaign.tone] ?? "bg-muted"
          )}
          aria-hidden="true"
        >
          {campaign.emoji}
        </span>
        <span className="text-right text-sm">
          <span className="block text-2xl font-extrabold text-violet-600">
            {campaign.progress}%
          </span>
          <span className="text-xs text-muted-foreground">
            of {campaign.goal}
          </span>
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold">{campaign.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {campaign.description}
      </p>

      <div
        role="img"
        aria-label={`${campaign.title} is ${campaign.progress}% complete`}
        className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          className={cn(
            "h-full rounded-full transition-all",
            toneBarClasses[campaign.tone] ?? "bg-violet-500"
          )}
          style={{ width: `${campaign.progress}%` }}
        />
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Users className="size-3.5" aria-hidden="true" />
          {campaign.participants.toLocaleString()} participants
        </span>
        <Link
          href="/community"
          className="inline-flex items-center gap-1 font-semibold text-violet-600 transition-colors hover:text-violet-500"
        >
          {campaign.ctaLabel}
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function AwarenessCampaigns() {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            <Megaphone className="size-4 text-violet-600" aria-hidden="true" />
            Awareness Campaigns
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Spread the Word, Change Lives
          </h2>
          <p className="mt-4 text-muted-foreground">
            Awareness is the first step to action. Join a campaign, share it
            with friends, and help us shift how the world sees animal welfare.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {awarenessCampaigns.map((campaign) => (
            <AwarenessCampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Want to launch a campaign idea of your own?{" "}
          <Link
            href="/contact"
            className="font-semibold text-violet-600 underline-offset-4 hover:underline"
          >
            Talk to our outreach team
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
