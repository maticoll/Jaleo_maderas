"use client";

import type { PriceTier } from "@/lib/types";
import { TIER_SHORT } from "@/lib/types";

interface Props {
  value: PriceTier;
  onChange: (t: PriceTier) => void;
}

export function TierToggle({ value, onChange }: Props) {
  const opts: PriceTier[] = ["consolidado", "deposito"];
  return (
    <div
      role="radiogroup"
      aria-label="Tier de precio"
      className="flex w-full rounded-xl bg-jaleo-cream p-1 ring-1 ring-jaleo/20"
    >
      {opts.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt)}
            className={
              "flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition " +
              (active
                ? "bg-jaleo text-white shadow-sm"
                : "text-jaleo-ink/70 hover:text-jaleo-ink")
            }
            type="button"
          >
            {TIER_SHORT[opt]}
          </button>
        );
      })}
    </div>
  );
}
