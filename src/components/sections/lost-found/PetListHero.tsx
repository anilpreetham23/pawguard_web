import { Footprints, PawPrint } from "lucide-react";
import Container from "@/components/layout/container";
import type { LostFoundKind } from "@/types";

interface PetListHeroProps {
  kind: LostFoundKind;
}

export default function PetListHero({ kind }: PetListHeroProps) {
  const isLost = kind === "lost";
  const Icon = isLost ? PawPrint : Footprints;

  return (
    <section className="relative overflow-hidden bg-[#0f1518] py-14 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(14,165,233,0.2),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(34,197,94,0.1),transparent_55%)]"
      />
      <Container>
        <div className="relative mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            <Icon className="size-4" aria-hidden="true" />
            {isLost ? "Lost Pets" : "Found Pets"}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            {isLost ? "Help Them Get Home" : "Someone's Pet Is Waiting"}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60">
            {isLost
              ? "Browse the latest lost pet reports from your community. A quick share could be the difference between a worried owner and a happy reunion."
              : "Browse recently found animals. If one of these looks familiar, it could be your missing pet — get in touch with the finder today."}
          </p>
        </div>
      </Container>
    </section>
  );
}
