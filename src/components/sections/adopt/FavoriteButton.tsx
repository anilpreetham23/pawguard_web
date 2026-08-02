"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  petId: string;
  petName: string;
  className?: string;
}

export default function FavoriteButton({
  petId,
  petName,
  className,
}: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleClick = () => {
    setIsFavorite((prev) => !prev);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={
        isFavorite
          ? `Remove ${petName} from favorites`
          : `Add ${petName} to favorites`
      }
      aria-pressed={isFavorite}
      data-pet-id={petId}
      className={cn(
        "flex size-9 items-center justify-center rounded-full border bg-background/90 shadow-sm backdrop-blur-sm transition-all duration-200",
        "hover:scale-110 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        isFavorite
          ? "border-red-200 text-red-500"
          : "border-border text-muted-foreground hover:text-red-500",
        className
      )}
    >
      <Heart
        className={cn("size-4 transition-transform", isFavorite && "fill-current")}
        aria-hidden="true"
      />
    </button>
  );
}
