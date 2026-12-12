"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export type Plan = {
  name: string;
  blurb: string;
  monthly: number;
  annual: number;
  features: string[];
  cta: string;
  featured?: boolean;
};

function Check() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="mt-0.5 h-4 w-4 shrink-0 text-accent-2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8.5 6.2 11.7 13 4.9" />
    </svg>
  );
}

export function Pricing({ plans }: { plans: Plan[] }) {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="flex flex-col items-center gap-10">
      <div
        role="group"
        aria-label="Billing period"
        className="inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1"
      >
        {(
          [
            ["Monthly", false],
            ["Annual · save 20%", true],
          ] as const
        ).map(([label, value]) => (
          <button
            key={label}
            type="button"
            onClick={() => setAnnual(value)}
            aria-pressed={annual === value}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
              annual === value
                ? "bg-accent text-on-accent"
                : "text-muted hover:text-ink",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid w-full gap-5 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "flex flex-col rounded-card border p-7",
              plan.featured
                ? "border-accent bg-surface-2 shadow-[0_0_0_1px_var(--accent)]"
                : "border-line bg-surface",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-ink">{plan.name}</h3>
              {plan.featured ? (
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-on-accent">
                  Popular
                </span>
              ) : null}
            </div>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              {plan.blurb}
            </p>

            <p className="mt-6 flex items-baseline gap-1.5">
              <span className="font-mono text-4xl font-semibold tracking-tight text-ink tabular-nums">
                ${annual ? plan.annual : plan.monthly}
              </span>
              <span className="text-sm text-muted">/ month</span>
            </p>
            <p className="mt-1 text-xs text-muted">
              {annual ? "billed annually" : "billed monthly"}
            </p>

            <ul className="mt-7 flex flex-col gap-3">
              {plan.features.map((f) => (
                <li
                  key={f}
                  className="flex gap-2.5 text-sm leading-relaxed text-muted"
                >
                  <Check />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <Button
              href="#cta"
              size="lg"
              variant={plan.featured ? "primary" : "secondary"}
              className="mt-8 w-full"
            >
              {plan.cta}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
