"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import SocialIcon from "@/components/shared/SocialIcon";
import { cn } from "@/lib/utils";

interface ShareArticleProps {
  title: string;
  url: string;
}

export default function ShareArticle({ title, url }: ShareArticleProps) {
  const [copied, setCopied] = useState(false);

  const pageUrl =
    typeof window !== "undefined" ? window.location.href : url;

  const shareText = `${title} — via PawGuard`;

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
        shareText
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
    <div>
      <div
        className="flex items-center gap-2"
        role="group"
        aria-label="Share this page"
      >
        {shareBase.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share this page on ${social.label}`}
            className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-violet-400/40 hover:text-violet-600 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <SocialIcon label={social.label} />
          </a>
        ))}
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy link to this page"
          className={cn(
            "flex size-9 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
            copied
              ? "border-violet-300 text-violet-600"
              : "border-border text-muted-foreground hover:border-violet-400/40 hover:text-violet-600"
          )}
        >
          {copied ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <Link2 className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>
      <p className="mt-3 flex items-start gap-2 text-xs text-muted-foreground">
        <Share2 className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        Sharing stories is a free way to grow our community.
      </p>
    </div>
  );
}
