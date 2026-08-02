import { CheckCircle2, Sparkles } from "lucide-react";
import Container from "@/components/layout/container";
import DonationImage from "@/components/sections/donate/DonationImage";
import { communityIntroContent } from "@/constants/community";

export default function CommunityIntro() {
  return (
    <section className="py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <DonationImage
              tone="violet"
              emoji="🤝"
              label="Community members volunteering together"
              className="aspect-[4/3] w-full rounded-2xl shadow-lg"
              emojiClassName="text-9xl"
            />
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border bg-card p-5 shadow-lg sm:block">
              <p className="text-3xl font-extrabold text-violet-600">3,800+</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Active volunteers
              </p>
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              <Sparkles className="size-4 text-violet-600" aria-hidden="true" />
              {communityIntroContent.badge}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              {communityIntroContent.title}
            </h2>
            {communityIntroContent.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {communityIntroContent.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2 text-sm font-medium"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-violet-600"
                    aria-hidden="true"
                  />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
