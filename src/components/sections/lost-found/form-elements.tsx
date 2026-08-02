import { MapPin } from "lucide-react";

export {
  FormLabel,
  FieldError,
  inputClass,
  textareaClass,
  IconRadioGroup,
  ReviewGroup,
  type IconOption,
  type RadioField,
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
      className="relative flex h-48 flex-col items-center justify-center overflow-hidden rounded-xl border bg-gray-50 text-center"
      role="img"
      aria-label={label}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.06),transparent_60%)]"
      />
      <span className="relative flex size-11 items-center justify-center rounded-full bg-sky-100 shadow-md">
        <MapPin className="size-5 text-sky-600" aria-hidden="true" />
      </span>
      <p className="relative mt-3 text-sm font-medium">Interactive map preview</p>
      <p className="relative mt-1 max-w-xs px-4 text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
