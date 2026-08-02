import CardCTA from "@/components/shared/CardCTA";
import { ctaContent } from "@/constants/home";

export default function CTA() {
  return (
    <CardCTA
      badge="Join Our Community"
      title={ctaContent.heading}
      description={ctaContent.description}
      primaryButton={{ ...ctaContent.primaryButton, icon: "🐶" }}
      secondaryButton={{ ...ctaContent.secondaryButton, icon: "🤝" }}
      glow="top"
    />
  );
}
