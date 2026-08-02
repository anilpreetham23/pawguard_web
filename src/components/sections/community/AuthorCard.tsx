import { toneClasses } from "@/components/sections/community/tones";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/types";

interface AuthorCardProps {
  post: BlogPost;
}

export default function AuthorCard({ post }: AuthorCardProps) {
  const { author } = post;
  return (
    <div className="flex items-start gap-4 rounded-2xl border bg-card p-6 shadow-sm">
      <span
        className={cn(
          "flex size-14 shrink-0 items-center justify-center rounded-full text-lg font-bold",
          toneClasses[author.tone] ?? "bg-muted text-muted-foreground"
        )}
        aria-hidden="true"
      >
        {author.initials}
      </span>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">
          Written by
        </p>
        <h3 className="mt-1 font-semibold">{author.name}</h3>
        <p className="text-sm text-muted-foreground">{author.role}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Part of the PawGuard community team, dedicated to sharing stories
          that inspire care and action for animals.
        </p>
      </div>
    </div>
  );
}
