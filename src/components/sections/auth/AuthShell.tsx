import type { ReactNode } from "react";

interface AuthShellProps {
  badge?: string;
  title: string;
  description?: string;
  children: ReactNode;
}

/** Centered card shell used by the login and register pages. */
export default function AuthShell({
  badge,
  title,
  description,
  children,
}: AuthShellProps) {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto w-full max-w-md px-4 sm:px-6">
        <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
          <div className="mb-8">
            {badge && (
              <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
                {badge}
              </span>
            )}
            <h1 className="mt-4 text-2xl font-bold tracking-tight md:text-3xl">
              {title}
            </h1>
            {description && (
              <p className="mt-2 text-sm text-muted-foreground">{description}</p>
            )}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
