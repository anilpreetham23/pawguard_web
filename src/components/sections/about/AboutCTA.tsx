import CardCTA from "@/components/shared/CardCTA";
import { aboutCTA } from "@/constants/about";

export default function AboutCTA() {
  return (
    <CardCTA
      badge={aboutCTA.badge.replace("🐾 ", "")}
      title={aboutCTA.title}
      description={aboutCTA.description}
      primaryButton={{ ...aboutCTA.primaryButton, icon: "🐶" }}
      secondaryButton={{ ...aboutCTA.secondaryButton, icon: "🤝" }}
    />
  );
}
