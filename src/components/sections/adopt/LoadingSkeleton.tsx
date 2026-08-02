import { cn } from "@/lib/utils";

export function PetCardSkeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "overflow-hidden rounded-2xl border bg-card shadow-sm",
        className
      )}
    >
      <div className="aspect-[4/3] w-full animate-pulse bg-muted" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
        <div className="h-3 w-full animate-pulse rounded bg-muted" />
        <div className="h-3 w-4/5 animate-pulse rounded bg-muted" />
        <div className="flex gap-3 pt-2">
          <div className="h-10 flex-1 animate-pulse rounded-lg bg-muted" />
          <div className="h-10 flex-1 animate-pulse rounded-lg bg-muted" />
        </div>
      </div>
    </div>
  );
}

interface PetGridSkeletonProps {
  count?: number;
}

export default function PetGridSkeleton({ count = 6 }: PetGridSkeletonProps) {
  return (
    <div
      className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
      aria-label="Loading pets"
      role="status"
    >
      {Array.from({ length: count }, (_, i) => (
        <PetCardSkeleton key={i} />
      ))}
      <span className="sr-only">Loading available pets...</span>
    </div>
  );
}
