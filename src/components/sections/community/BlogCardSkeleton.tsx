export default function BlogCardSkeleton() {
  return (
    <article
      className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm"
      aria-hidden="true"
    >
      <div className="aspect-[16/10] w-full animate-pulse bg-muted" />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex gap-4">
          <div className="h-3 w-20 animate-pulse rounded bg-muted" />
          <div className="h-3 w-16 animate-pulse rounded bg-muted" />
        </div>
        <div className="mt-3 h-5 w-11/12 animate-pulse rounded bg-muted" />
        <div className="mt-2 h-5 w-3/4 animate-pulse rounded bg-muted" />
        <div className="mt-4 space-y-2">
          <div className="h-3 w-full animate-pulse rounded bg-muted" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-muted" />
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="size-9 animate-pulse rounded-full bg-muted" />
          <div className="space-y-2">
            <div className="h-3 w-28 animate-pulse rounded bg-muted" />
            <div className="h-3 w-20 animate-pulse rounded bg-muted" />
          </div>
        </div>
        <div className="mt-auto pt-5">
          <div className="h-10 w-full animate-pulse rounded-lg bg-muted" />
        </div>
      </div>
    </article>
  );
}
