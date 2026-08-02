"use client";

import { useState } from "react";
import { Link2, Check } from "lucide-react";
import SocialIcon from "@/components/shared/SocialIcon";
import { cn } from "@/lib/utils";
import type { Pet } from "@/types";

interface ShareButtonsProps {
  pet: Pet;
}

export default function ShareButtons({ pet }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const shareBase = [
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        typeof window !== "undefined" ? window.location.href : ""
      )}`,
    },
    {
      label: "Twitter",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        `Meet ${pet.name}! Adopt this adorable ${pet.breed} through PawGuard.`
      )}&url=${encodeURIComponent(
        typeof window !== "undefined" ? window.location.href : ""
      )}`,
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        typeof window !== "undefined" ? window.location.href : ""
      )}`,
    },
  ];

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Share this pet">
      {shareBase.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share ${pet.name} on ${social.label}`}
          className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <SocialIcon label={social.label} />
        </a>
      ))}
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy link to this pet"
        className={cn(
          "flex size-9 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          copied
            ? "border-emerald-200 text-emerald-600"
            : "border-border text-muted-foreground hover:border-primary/30 hover:text-primary"
        )}
      >
        {copied ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Link2 className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
