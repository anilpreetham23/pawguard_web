"use client";

import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className={cn(
        "flex size-9 items-center justify-center rounded-full border transition-all duration-300",
        "border-white/20 text-white/60 hover:border-white/40 hover:text-white hover:bg-white/10",
        "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/50",
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-2 opacity-0 pointer-events-none"
      )}
    >
      <ChevronUp className="size-5" aria-hidden="true" />
    </button>
  );
}
