"use client";

import { useFilterNavigation } from "./url-filter-state";

const CONDITIONS = [
  { value: "new", label: "New" },
  { value: "like-new", label: "Like New" },
  { value: "used", label: "Used" },
  { value: "refurbished", label: "Refurbished" },
];

/**
 * Condition dropdown — pushes `condition` to the URL; "All Conditions"
 * removes the parameter.
 */
export function ConditionFilter({ value }: { value: string }) {
  const { applyFilters, isPending } = useFilterNavigation();

  return (
    <div className="flex flex-col">
      <label
        htmlFor="browse-condition"
        className="text-xs font-medium text-muted-foreground mb-1"
      >
        Condition
      </label>
      <select
        id="browse-condition"
        value={value}
        onChange={(e) => applyFilters({ condition: e.target.value || null })}
        aria-busy={isPending}
        className={`h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none ${
          isPending ? "opacity-70" : ""
        }`}
      >
        <option value="">All Conditions</option>
        {CONDITIONS.map((condition) => (
          <option key={condition.value} value={condition.value}>
            {condition.label}
          </option>
        ))}
      </select>
    </div>
  );
}
