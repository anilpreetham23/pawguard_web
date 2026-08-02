import { cn } from "@/lib/utils";

export const inputClass =
  "h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50";

export const textareaClass =
  "w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50";

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-sm text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FormLabel({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium">
      {children}
      {required && (
        <span className="ml-0.5 text-destructive" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

export interface IconOption {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  emoji?: string;
}

export interface RadioField {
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
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/40"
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
                      ? "bg-primary/10 text-primary"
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
                <span className={cn(isSelected && "text-primary")}>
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
                  isSelected ? "border-primary" : "border-border"
                )}
              >
                {isSelected && (
                  <span className="size-2.5 rounded-full bg-primary" />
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
          className="rounded text-sm font-medium text-primary transition-colors hover:text-primary/70 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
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
