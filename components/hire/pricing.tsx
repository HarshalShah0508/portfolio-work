"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { usdFor, type Package } from "@/lib/content/hire";

/**
 * Service pricing with a currency switch.
 *
 * Deliberately not the shared `Pricing` component: that one models SaaS
 * subscription plans (monthly/annual for the same product). These are
 * one-off project prices in two currencies, which is a different shape.
 *
 * INR is the default and the real price — these are the figures quoted on
 * calls here. The dollar column is derived from the rupee one by `usdFor`
 * rather than stored, so the two cannot drift apart when one is edited.
 */

const currencies = {
  inr: { label: "INR", symbol: "₹", format: (n: number) => n.toLocaleString("en-IN") },
  usd: { label: "USD", symbol: "$", format: (n: number) => n.toLocaleString("en-US") },
} as const;

type CurrencyKey = keyof typeof currencies;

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

export function ServicePricing({ packages }: { packages: Package[] }) {
  const [currency, setCurrency] = useState<CurrencyKey>("inr");
  const active = currencies[currency];

  return (
    <div className="flex flex-col items-center gap-10">
      <div
        role="group"
        aria-label="Currency"
        className="inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1"
      >
        {(Object.keys(currencies) as CurrencyKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setCurrency(key)}
            aria-pressed={currency === key}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
              currency === key
                ? "bg-accent text-on-accent"
                : "text-muted hover:text-ink",
            )}
          >
            {currencies[key].symbol} {currencies[key].label}
          </button>
        ))}
      </div>

      <div className="grid w-full gap-5 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((pkg) => (
          <div
            key={pkg.name}
            className={cn(
              "flex flex-col rounded-card border p-7",
              pkg.featured
                ? "border-accent bg-surface-2 shadow-[0_0_0_1px_var(--accent)]"
                : "border-line bg-surface",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-ink">{pkg.name}</h3>
              {pkg.featured ? (
                <span className="whitespace-nowrap rounded-full bg-accent px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-on-accent">
                  Popular
                </span>
              ) : null}
            </div>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              {pkg.blurb}
            </p>

            <p className="mt-6 flex items-baseline gap-1.5">
              <span className="font-mono text-4xl font-semibold tracking-tight text-ink tabular-nums">
                {active.symbol}
                {active.format(currency === "usd" ? usdFor(pkg.inr) : pkg.inr)}
              </span>
              {pkg.unit ? (
                <span className="text-sm text-muted">/ {pkg.unit}</span>
              ) : null}
            </p>
            <p className="mt-1 text-xs text-muted">
              {pkg.unit === "month" ? "cancel any time" : "fixed price, paid 50% up front"}
            </p>

            <ul className="mt-7 flex flex-col gap-3">
              {pkg.features.map((f) => (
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
              href="#contact"
              size="lg"
              variant={pkg.featured ? "primary" : "secondary"}
              className="mt-8 w-full"
            >
              Start this
            </Button>
          </div>
        ))}
      </div>

      <p className="max-w-xl text-center text-sm leading-relaxed text-muted">
        Prices are fixed, not starting points. Half up front, half on launch.
        If the scope turns out to be bigger than what is listed, I tell you
        before building, not after.
      </p>
    </div>
  );
}
