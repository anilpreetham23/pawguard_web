import { cn } from "@/lib/utils";

type ImageVariant = "light" | "base" | "deep";

const gradientMap: Record<string, Record<ImageVariant, string>> = {
  amber: {
    light: "from-amber-50 to-orange-100",
    base: "from-amber-100 to-orange-200",
    deep: "from-amber-200 to-orange-300",
  },
  purple: {
    light: "from-purple-50 to-pink-100",
    base: "from-purple-100 to-pink-200",
    deep: "from-purple-200 to-pink-300",
  },
  sky: {
    light: "from-sky-50 to-cyan-100",
    base: "from-sky-100 to-cyan-200",
    deep: "from-sky-200 to-cyan-300",
  },
  rose: {
    light: "from-rose-50 to-pink-100",
    base: "from-rose-100 to-pink-200",
    deep: "from-rose-200 to-pink-300",
  },
  teal: {
    light: "from-teal-50 to-emerald-100",
    base: "from-teal-100 to-emerald-200",
    deep: "from-teal-200 to-emerald-300",
  },
};

export const galleryVariants: ImageVariant[] = ["light", "base", "deep"];

export function getGradient(tone: string, variant: ImageVariant = "base") {
  return gradientMap[tone]?.[variant] ?? gradientMap.teal[variant];
}

interface PetImageProps {
  tone: string;
  emoji: string;
  label: string;
  variant?: ImageVariant;
  className?: string;
  emojiClassName?: string;
}

export default function PetImage({
  tone,
  emoji,
  label,
  variant = "base",
  className,
  emojiClassName,
}: PetImageProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex items-center justify-center bg-gradient-to-br",
        getGradient(tone, variant),
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn("select-none drop-shadow-sm", emojiClassName)}
      >
        {emoji}
      </span>
    </div>
  );
}
