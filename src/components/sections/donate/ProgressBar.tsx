"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { campaignProgress } from "@/lib/donate";

interface ProgressBarProps {
  raised: number;
  goal: number;
  className?: string;
  barClassName?: string;
  animate?: boolean;
}

export default function ProgressBar({
  raised,
  goal,
  className,
  barClassName,
  animate = true,
}: ProgressBarProps) {
  const target = campaignProgress(raised, goal);
  const [width, setWidth] = useState(animate ? 0 : target);
  const ref = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!animate) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          requestAnimationFrame(() => {
            requestAnimationFrame(() => setWidth(target));
          });
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, animate]);

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={target}
      aria-label={`Campaign is ${target}% funded`}
      className={cn(
        "h-2.5 w-full overflow-hidden rounded-full bg-muted",
        className
      )}
    >
      <div
        className={cn(
          "h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-[width] duration-1000 ease-out",
          barClassName
        )}
        style={{ width: `${animate ? width : target}%` }}
      />
    </div>
  );
}
