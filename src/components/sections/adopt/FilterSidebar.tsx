"use client";

import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { genderOptions, availabilityOptions } from "@/constants/adoption";
import type { PetFilters, PetGender, AdoptionBadge } from "@/types";

interface FilterSidebarProps {
  filters: PetFilters;
  breeds: string[];
  temperaments: string[];
  onChange: (partial: Partial<PetFilters>) => void;
  onReset: () => void;
}

interface ChipProps {
  active: boolean;
  label: string;
  onClick: () => void;
}

function Chip({ active, label, onClick }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
      )}
    >
      {label}
    </button>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

export default function FilterSidebar({
  filters,
  breeds,
  temperaments,
  onChange,
  onReset,
}: FilterSidebarProps) {
  const hasActiveFilters =
    filters.search !== "" ||
    filters.breed !== "all" ||
    filters.gender !== "all" ||
    filters.temperament !== "all" ||
    filters.availability !== "all";

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider">Filters</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-primary/70 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 rounded"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      <FilterSection title="Breed">
        <select
          value={filters.breed}
          onChange={(e) => onChange({ breed: e.target.value })}
          aria-label="Filter by breed"
          className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm transition-colors focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50"
        >
          <option value="all">All Breeds</option>
          {breeds.map((breed) => (
            <option key={breed} value={breed}>
              {breed}
            </option>
          ))}
        </select>
      </FilterSection>

      <FilterSection title="Gender">
        <div className="flex flex-wrap gap-2">
          {genderOptions.map((option) => (
            <Chip
              key={option.value}
              active={filters.gender === option.value}
              label={option.label}
              onClick={() => onChange({ gender: option.value as PetGender | "all" })}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Temperament">
        <select
          value={filters.temperament}
          onChange={(e) => onChange({ temperament: e.target.value })}
          aria-label="Filter by temperament"
          className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm transition-colors focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50"
        >
          <option value="all">All Temperaments</option>
          {temperaments.map((temperament) => (
            <option key={temperament} value={temperament}>
              {temperament}
            </option>
          ))}
        </select>
      </FilterSection>

      <FilterSection title="Availability">
        <div className="flex flex-wrap gap-2">
          {availabilityOptions.map((option) => (
            <Chip
              key={option.value}
              active={filters.availability === option.value}
              label={option.label}
              onClick={() => onChange({ availability: option.value as AdoptionBadge | "all" })}
            />
          ))}
        </div>
      </FilterSection>
    </div>
  );
}
