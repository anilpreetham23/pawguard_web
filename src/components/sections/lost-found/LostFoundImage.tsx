"use client";

import { useCallback, useState } from "react";
import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

type ImageVariant = "light" | "base" | "deep";

const gradientMap: Record<string, Record<ImageVariant, string>> = {
  amber: {
    light: "from-amber-50 to-orange-100",
    base: "from-amber-100 to-orange-200",
    deep: "from-amber-200 to-orange-300",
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
  violet: {
    light: "from-violet-50 to-purple-100",
    base: "from-violet-100 to-purple-200",
    deep: "from-violet-200 to-purple-300",
  },
  indigo: {
    light: "from-indigo-50 to-blue-100",
    base: "from-indigo-100 to-blue-200",
    deep: "from-indigo-200 to-blue-300",
  },
  orange: {
    light: "from-orange-50 to-amber-100",
    base: "from-orange-100 to-amber-200",
    deep: "from-orange-200 to-amber-300",
  },
  slate: {
    light: "from-slate-50 to-gray-200",
    base: "from-slate-100 to-gray-300",
    deep: "from-slate-200 to-gray-400",
  },
};

function getGradient(tone: string, variant: ImageVariant = "base") {
  return gradientMap[tone]?.[variant] ?? gradientMap.teal[variant];
}

interface LostFoundImageProps {
  tone: string;
  emoji: string;
  label: string;
  variant?: ImageVariant;
  className?: string;
  emojiClassName?: string;
  photoCount?: number;
  /** Backend photo URL — renders the real photo when present, else the gradient. */
  src?: string | null;
}

export default function LostFoundImage({
  tone,
  emoji,
  label,
  variant = "base",
  className,
  emojiClassName,
  photoCount,
  src,
}: LostFoundImageProps) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const showPhoto = Boolean(src) && !photoFailed;

  const handlePhotoError = useCallback(() => {
    setPhotoFailed(true);
  }, []);

  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br",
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
      {showPhoto && (
        <img
          src={src as string}
          alt={label}
          onError={handlePhotoError}
          className="absolute inset-0 size-full object-cover"
        />
      )}
      {photoCount !== undefined && photoCount > 0 && (
        <span
          className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm"
          aria-hidden="true"
        >
          <Camera className="size-3" />
          {photoCount}
        </span>
      )}
    </div>
  );
}
