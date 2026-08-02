import { AlertCircle } from "lucide-react";

/** Inline error banner shared by the auth forms. */
export default function FormErrorBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4"
    >
      <AlertCircle
        className="mt-0.5 size-5 shrink-0 text-destructive"
        aria-hidden="true"
      />
      <p className="text-sm text-destructive">{message}</p>
    </div>
  );
}
