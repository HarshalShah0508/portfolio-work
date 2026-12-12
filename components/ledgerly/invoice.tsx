/**
 * Ledgerly hero visual: an invoice document with two floating status cards.
 * All CSS and SVG, no image assets.
 */

const lines = [
  ["Brand identity — discovery", "12 hrs", "1,080.00"],
  ["Logo system and marks", "18 hrs", "1,620.00"],
  ["Guidelines document", "9 hrs", "810.00"],
];

function Row({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-sm">
      <span className={strong ? "font-medium text-ink" : "text-muted"}>
        {label}
      </span>
      <span
        className={`font-mono tabular-nums ${strong ? "text-ink" : "text-muted"}`}
      >
        {value}
      </span>
    </div>
  );
}

export function InvoiceVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* paper */}
      <div className="rounded-card border border-line bg-surface p-7 shadow-[0_24px_60px_-28px_rgba(24,32,28,0.35)]">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
              Invoice
            </p>
            <p className="mt-1 font-mono text-lg font-semibold tracking-tight text-ink">
              INV-0241
            </p>
          </div>
          <span
            className="rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider"
            style={{
              background: "color-mix(in oklab, var(--accent) 12%, transparent)",
              color: "var(--accent)",
            }}
          >
            Paid
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 border-y border-line py-5 text-sm">
          <div>
            <p className="text-[0.68rem] uppercase tracking-wider text-muted">
              Billed to
            </p>
            <p className="mt-1.5 font-medium text-ink">Harbour &amp; Co</p>
            <p className="text-muted">Lisbon, Portugal</p>
          </div>
          <div>
            <p className="text-[0.68rem] uppercase tracking-wider text-muted">
              Due
            </p>
            <p className="mt-1.5 font-medium text-ink">14 days</p>
            <p className="text-muted">Net terms</p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3">
          {lines.map(([label, hours, amount]) => (
            <div key={label} className="flex items-baseline justify-between gap-4">
              <div>
                <p className="text-sm text-ink">{label}</p>
                <p className="text-xs text-muted">{hours}</p>
              </div>
              <p className="font-mono text-sm tabular-nums text-ink">
                €{amount}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-2 border-t border-line pt-5">
          <Row label="Subtotal" value="€3,510.00" />
          <Row label="VAT · reverse charge" value="€0.00" />
          <Row label="Total" value="€3,510.00" strong />
        </div>

        <div
          className="mt-6 flex items-center justify-center rounded-full py-3 text-sm font-medium"
          style={{ background: "var(--accent)", color: "var(--on-accent)" }}
        >
          Pay invoice
        </div>
      </div>

      {/* floating: payment received */}
      <div className="absolute -right-3 -top-5 hidden w-52 sm:block rounded-xl border border-line bg-surface p-3.5 shadow-[0_16px_40px_-20px_rgba(24,32,28,0.45)] sm:-right-8">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="flex h-7 w-7 items-center justify-center rounded-full"
            style={{
              background: "color-mix(in oklab, var(--accent) 14%, transparent)",
              color: "var(--accent)",
            }}
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8.5 6.2 11.7 13 4.9" />
            </svg>
          </span>
          <div>
            <p className="text-[0.72rem] font-medium text-ink">
              Payment received
            </p>
            <p className="font-mono text-[0.65rem] text-muted">
              €3,510.00 · 2 days early
            </p>
          </div>
        </div>
      </div>

      {/* floating: reminder cancelled */}
      <div className="absolute -bottom-7 -left-3 hidden w-56 sm:block rounded-xl border border-line bg-surface p-3.5 shadow-[0_16px_40px_-20px_rgba(24,32,28,0.45)] sm:-left-10">
        <p className="text-[0.72rem] font-medium text-ink">
          Reminder sequence stopped
        </p>
        <p className="mt-1 text-[0.68rem] leading-relaxed text-muted">
          Invoice settled before the first nudge was due.
        </p>
      </div>
    </div>
  );
}
