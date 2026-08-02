import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { FieldError } from "@/components/ui/form-elements";

export {
  FormLabel,
  FieldError,
  inputClass,
  textareaClass,
} from "@/components/ui/form-elements";

interface IconOption {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  emoji?: string;
}

interface RadioField {
  value: string;
  onChange: (value: string) => void;
}

export function IconRadioGroup({
  legend,
  name,
  options,
  field,
  error,
  gridClass = "grid-cols-2 sm:grid-cols-3",
}: {
  legend: string;
  name: string;
  options: IconOption[];
  field: RadioField;
  error?: string;
  gridClass?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 block text-sm font-medium">{legend}</legend>
      <div className={cn("grid gap-3", gridClass)}>
        {options.map((option) => {
          const isSelected = field.value === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-medium transition-colors",
                isSelected
                  ? "border-violet-500 bg-violet-500/5"
                  : "border-border hover:border-violet-400/40"
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={isSelected}
                onChange={() => field.onChange(option.value)}
                className="sr-only"
              />
              {option.icon && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-lg",
                    isSelected
                      ? "bg-violet-500/10 text-violet-600"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {option.icon}
                </span>
              )}
              {option.emoji && (
                <span aria-hidden="true" className="text-2xl">
                  {option.emoji}
                </span>
              )}
              <span className="flex flex-col">
                <span className={cn(isSelected && "text-violet-600")}>
                  {option.label}
                </span>
                {option.description && (
                  <span className="mt-0.5 text-xs font-normal text-muted-foreground">
                    {option.description}
                  </span>
                )}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "ml-auto flex size-5 shrink-0 items-center justify-center rounded-full border-2",
                  isSelected ? "border-violet-500" : "border-border"
                )}
              >
                {isSelected && (
                  <span className="size-2.5 rounded-full bg-violet-500" />
                )}
              </span>
            </label>
          );
        })}
      </div>
      {error && <FieldError message={error} />}
    </fieldset>
  );
}

export function CheckboxGroup({
  legend,
  name,
  options,
  selected,
  onToggle,
  error,
  gridClass = "grid-cols-2 sm:grid-cols-3",
}: {
  legend: string;
  name: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
  error?: string;
  gridClass?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 block text-sm font-medium">{legend}</legend>
      <div className={cn("grid gap-3", gridClass)}>
        {options.map((option) => {
          const isSelected = selected.includes(option);
          return (
            <label
              key={option}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-medium transition-colors",
                isSelected
                  ? "border-violet-500 bg-violet-500/5"
                  : "border-border hover:border-violet-400/40"
              )}
            >
              <input
                type="checkbox"
                name={name}
                value={option}
                checked={isSelected}
                onChange={() => onToggle(option)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
                  isSelected
                    ? "border-violet-500 bg-violet-500"
                    : "border-border bg-background"
                )}
              >
                {isSelected && (
                  <svg
                    viewBox="0 0 12 12"
                    className="size-3 text-white"
                    fill="none"
                  >
                    <path
                      d="M2.5 6.5L5 9L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              {option}
            </label>
          );
        })}
      </div>
      {error && <FieldError message={error} />}
    </fieldset>
  );
}

export function ReviewGroup({
  title,
  step,
  items,
  onEdit,
}: {
  title: string;
  step: number;
  items: { label: string; value: string }[];
  onEdit: (step: number) => void;
}) {
  return (
    <div className="rounded-2xl border bg-card p-5 md:p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </h3>
        <button
          type="button"
          onClick={() => onEdit(step)}
          className="rounded text-sm font-medium text-violet-600 transition-colors hover:text-violet-500 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Edit
        </button>
      </div>
      <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col">
            <dt className="text-xs text-muted-foreground">{item.label}</dt>
            <dd className="mt-0.5 text-sm font-medium">
              {item.value || "—"}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function MapPlaceholder({
  label,
  description,
}: {
  label: string;
  description: string;
}) {
  return (
    <div
      className="relative flex h-56 flex-col items-center justify-center overflow-hidden rounded-xl border bg-gray-50 text-center"
      role="img"
      aria-label={label}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.08),transparent_60%)]"
      />
      <span className="relative flex size-11 items-center justify-center rounded-full bg-violet-100 shadow-md">
        <MapPin className="size-5 text-violet-600" aria-hidden="true" />
      </span>
      <p className="relative mt-3 text-sm font-medium">Interactive map preview</p>
      <p className="relative mt-1 max-w-xs px-4 text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
