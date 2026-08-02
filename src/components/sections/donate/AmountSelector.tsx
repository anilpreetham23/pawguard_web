"use client";

import { cn } from "@/lib/utils";
import { currencySymbol } from "@/constants/donate";

interface AmountSelectorProps {
  presetAmounts: number[];
  amount: string;
  onChange: (amount: string) => void;
  error?: string;
}

export default function AmountSelector({
  presetAmounts,
  amount,
  onChange,
  error,
}: AmountSelectorProps) {
  const numericAmount = Number.parseFloat(amount);
  const isCustom = !presetAmounts.some((p) => p === numericAmount);

  return (
    <fieldset>
      <legend className="mb-3 block text-sm font-medium">
        Choose an amount
      </legend>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {presetAmounts.map((preset) => {
          const isSelected = numericAmount === preset;
          return (
            <button
              key={preset}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange(String(preset))}
              className={cn(
                "inline-flex h-14 items-center justify-center rounded-xl border text-base font-semibold transition-all focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                isSelected
                  ? "border-emerald-500 bg-emerald-500 text-white shadow-sm"
                  : "border-border bg-background hover:border-emerald-500/50 hover:text-emerald-600"
              )}
            >
              {currencySymbol}
              {preset}
            </button>
          );
        })}
      </div>

      <div className="mt-3">
        <label htmlFor="custom-amount" className="sr-only">
          Enter a custom donation amount
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
            {currencySymbol}
          </span>
          <input
            id="custom-amount"
            type="number"
            min={1}
            step={1}
            inputMode="numeric"
            placeholder="Custom amount"
            value={isCustom ? amount : ""}
            onChange={(e) => {
              onChange(e.target.value);
            }}
            className={cn(
              "h-11 w-full rounded-lg border border-input bg-background pl-8 pr-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50",
              isCustom && amount !== "" && "border-emerald-500"
            )}
          />
        </div>
      </div>

      {error && (
        <p className="mt-1.5 text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
