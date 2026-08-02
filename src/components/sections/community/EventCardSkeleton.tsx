export default function EventCardSkeleton() {
  return (
    <article
      className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm"
      aria-hidden="true"
    >
      <div className="aspect-[16/9] w-full animate-pulse bg-muted" />
      <div className="flex flex-1 flex-col p-5">
        <div className="h-5 w-4/5 animate-pulse rounded bg-muted" />
        <div className="mt-2 h-4 w-full animate-pulse rounded bg-muted" />
        <div className="mt-4 space-y-2">
          <div className="h-3.5 w-2/3 animate-pulse rounded bg-muted" />
          <div className="h-3.5 w-1/2 animate-pulse rounded bg-muted" />
          <div className="h-3.5 w-3/4 animate-pulse rounded bg-muted" />
        </div>
        <div className="mt-4 h-10 w-full animate-pulse rounded-lg bg-muted" />
      </div>
    </article>
  );
}
