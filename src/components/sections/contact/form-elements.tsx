import { MapPin } from "lucide-react";

export {
  FormLabel,
  FieldError,
  inputClass,
  textareaClass,
} from "@/components/ui/form-elements";

export function MapPlaceholder({
  label,
  description,
}: {
  label: string;
  description: string;
}) {
  return (
    <div
      className="relative flex h-64 flex-col items-center justify-center overflow-hidden rounded-xl border bg-gray-50 text-center"
      role="img"
      aria-label={label}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-cyan-300/70"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10"
      />
      <span className="relative flex size-11 items-center justify-center rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/30">
        <MapPin className="size-5 text-white" aria-hidden="true" />
      </span>
      <p className="relative mt-3 text-sm font-medium">PawGuard Headquarters</p>
      <p className="relative mt-1 max-w-xs px-4 text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
