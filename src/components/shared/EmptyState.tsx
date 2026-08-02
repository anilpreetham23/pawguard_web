import type { LucideIcon } from "lucide-react";
import { SearchX } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  actionLabel?: string;
  onAction?: () => void;
  actionClassName?: string;
  as?: "h2" | "h3";
  className?: string;
}

export default function EmptyState({
  title,
  description,
  icon: Icon = SearchX,
  actionLabel,
  onAction,
  actionClassName,
  as: Heading = "h3",
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center",
        className
      )}
    >
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Icon className="size-7 text-muted-foreground" aria-hidden="true" />
      </div>
      <Heading className="mt-5 text-lg font-semibold">{title}</Heading>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className={cn(
            "mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/80",
            "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
            actionClassName
          )}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
