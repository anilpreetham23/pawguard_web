import { cn } from "@/lib/utils";
import type { ContactDepartment } from "@/types";

interface DepartmentOption {
  id: ContactDepartment;
  label: string;
  description: string;
  emoji: string;
}

interface DepartmentSelectorProps {
  id: string;
  legend: string;
  options: DepartmentOption[];
  value: ContactDepartment | "";
  onChange: (value: ContactDepartment) => void;
  error?: string;
  required?: boolean;
}

export default function DepartmentSelector({
  id,
  legend,
  options,
  value,
  onChange,
  error,
  required,
}: DepartmentSelectorProps) {
  return (
    <fieldset>
      <legend className="mb-2 block text-sm font-medium">
        {legend}
        {required && (
          <span className="ml-0.5 text-destructive" aria-hidden="true">
            *
          </span>
        )}
      </legend>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((option) => {
          const isSelected = value === option.id;
          return (
            <label
              key={option.id}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-medium transition-colors",
                isSelected
                  ? "border-cyan-500 bg-cyan-500/5"
                  : "border-border hover:border-cyan-400/40"
              )}
            >
              <input
                type="radio"
                name={id}
                value={option.id}
                checked={isSelected}
                onChange={() => onChange(option.id)}
                className="sr-only"
              />
              <span aria-hidden="true" className="text-2xl">
                {option.emoji}
              </span>
              <span className="flex flex-col">
                <span className={cn(isSelected && "text-cyan-600")}>
                  {option.label}
                </span>
                <span className="mt-0.5 text-xs font-normal text-muted-foreground">
                  {option.description}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "ml-auto flex size-5 shrink-0 items-center justify-center rounded-full border-2",
                  isSelected ? "border-cyan-500" : "border-border"
                )}
              >
                {isSelected && (
                  <span className="size-2.5 rounded-full bg-cyan-500" />
                )}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p className="mt-1.5 text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
