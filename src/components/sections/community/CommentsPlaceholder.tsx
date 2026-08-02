import { MessageCircle } from "lucide-react";

interface CommentsPlaceholderProps {
  count: number;
}

export default function CommentsPlaceholder({
  count,
}: CommentsPlaceholderProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <MessageCircle className="size-4" aria-hidden="true" />
        Comments ({count})
      </h2>

      <div className="mt-6 space-y-4">
        <div className="flex items-start gap-3">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700"
            aria-hidden="true"
          >
            KM
          </span>
          <div className="flex-1 rounded-xl bg-muted/50 p-4">
            <p className="text-sm font-semibold">Kai Mitchell</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              What an inspiring story. It reminded me why I started fostering —
              thank you for sharing.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-700"
            aria-hidden="true"
          >
            JL
          </span>
          <div className="flex-1 rounded-xl bg-muted/50 p-4">
            <p className="text-sm font-semibold">Jordan Lee</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Shared this with my whole family. Can&apos;t wait to volunteer at
              the next adoption drive!
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-dashed p-5 text-center">
        <p className="text-sm font-medium">Join the conversation</p>
        <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
          Comments are currently read-only while we prepare our community
          launch. Soon you&apos;ll be able to share your thoughts right here.
        </p>
        <div className="mt-4 rounded-lg bg-muted/60 px-4 py-3 text-left text-sm text-muted-foreground">
          Share your thoughts with our community...
        </div>
      </div>
    </div>
  );
}
