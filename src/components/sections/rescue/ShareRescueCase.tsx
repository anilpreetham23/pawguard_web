"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import SocialIcon from "@/components/shared/SocialIcon";
import { cn } from "@/lib/utils";
import type { RescueCase } from "@/types";

interface ShareRescueCaseProps {
  rescueCase: RescueCase;
}

export default function ShareRescueCase({
  rescueCase,
}: ShareRescueCaseProps) {
  const [copied, setCopied] = useState(false);

  const pageUrl =
    typeof window !== "undefined" ? window.location.href : `/rescue/${rescueCase.id}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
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
        pageUrl
      )}`,
    },
    {
      label: "Twitter",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        `${rescueCase.title} — help PawGuard respond.`
      )}&url=${encodeURIComponent(pageUrl)}`,
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        pageUrl
      )}`,
    },
  ];

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Share this rescue case">
      {shareBase.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share this case on ${social.label}`}
          className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <SocialIcon label={social.label} />
        </a>
      ))}
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy link to this rescue case"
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
