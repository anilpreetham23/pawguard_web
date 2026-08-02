"use client";

import { ChevronDown } from "lucide-react";
import { sortOptions } from "@/constants/adoption";
import type { SortOption } from "@/types";

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="relative">
      <label htmlFor="sort-options" className="sr-only">
        Sort pets
      </label>
      <select
        id="sort-options"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="h-11 w-full appearance-none rounded-lg border border-input bg-background pl-4 pr-10 text-sm font-medium transition-colors focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50 md:w-52"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
    </div>
  );
}
