/**
 * The product mockup in the Pulsegrid hero. Pure SVG and CSS — no image
 * assets — so it stays sharp at any density and costs nothing to load.
 */

const area =
  "M0,70 C18,66 28,54 42,52 C56,50 64,60 78,54 C92,48 100,36 116,34 C132,32 140,42 156,36 C172,30 180,16 198,13 C214,10 226,18 240,12";

const bars = [
  24, 38, 31, 45, 40, 52, 44, 58, 49, 63, 55, 70, 61, 74, 66, 81, 72, 86, 76,
  91, 82, 94, 88, 100,
];

function StatTile({
  label,
  value,
  delta,
  up = true,
}: {
  label: string;
  value: string;
  delta: string;
  up?: boolean;
}) {
  return (
    <div className="rounded-lg border border-line bg-surface-2 p-3">
      <p className="text-[0.62rem] uppercase tracking-wider text-muted">
        {label}
      </p>
      <p className="mt-1.5 font-mono text-lg font-semibold tabular-nums text-ink">
        {value}
      </p>
      <p
        className="mt-0.5 flex items-center gap-1 text-[0.65rem] tabular-nums"
        style={{ color: up ? "var(--accent-2)" : "#ff6b6b" }}
      >
        <span aria-hidden>{up ? "▲" : "▼"}</span>
        {delta}
      </p>
    </div>
  );
}

export function Dashboard() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/40">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <p className="ml-3 truncate font-mono text-[0.68rem] text-muted">
          app.pulsegrid.io / dashboards / activation
        </p>
      </div>

      <div className="grid gap-4 p-4 sm:grid-cols-[1fr_200px] sm:p-5">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            <StatTile label="Weekly active" value="48,210" delta="12.4%" />
            <StatTile label="Activation" value="31.8%" delta="4.1%" />
            <StatTile label="Churn risk" value="612" delta="2.2%" up={false} />
          </div>

          {/* area chart */}
          <div className="rounded-lg border border-line bg-surface-2 p-4">
            <div className="flex items-baseline justify-between">
              <p className="text-[0.7rem] font-medium text-ink">
                Activated users
              </p>
              <p className="font-mono text-[0.62rem] text-muted">Last 30 days</p>
            </div>
            <svg
              viewBox="0 0 240 90"
              className="mt-3 h-24 w-full"
              preserveAspectRatio="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="pg-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--accent)"
                    stopOpacity="0.45"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--accent)"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>
              {[18, 40, 62].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="240"
                  y1={y}
                  y2={y}
                  stroke="var(--line)"
                  strokeWidth="1"
                />
              ))}
              <path d={`${area} L240,90 L0,90 Z`} fill="url(#pg-fill)" />
              <path
                d={area}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="240" cy="12" r="3.5" fill="var(--accent-2)" />
            </svg>
          </div>

          {/* bar chart */}
          <div className="rounded-lg border border-line bg-surface-2 p-4">
            <p className="text-[0.7rem] font-medium text-ink">
              Events per hour
            </p>
            <div className="mt-3 flex h-14 items-end gap-[3px]">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-[2px]"
                  style={{
                    height: `${h}%`,
                    background:
                      i === bars.length - 1
                        ? "var(--accent-2)"
                        : "color-mix(in oklab, var(--accent) 55%, transparent)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* funnel sidebar */}
        <div className="rounded-lg border border-line bg-surface-2 p-4">
          <p className="text-[0.7rem] font-medium text-ink">Signup funnel</p>
          <ul className="mt-4 flex flex-col gap-3.5">
            {[
              ["Visited", "100%", 100],
              ["Signed up", "42%", 42],
              ["Invited team", "28%", 28],
              ["Activated", "19%", 19],
            ].map(([label, pct, w]) => (
              <li key={label as string}>
                <div className="flex justify-between text-[0.65rem]">
                  <span className="text-muted">{label}</span>
                  <span className="font-mono tabular-nums text-ink">{pct}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${w}%`,
                      background:
                        "linear-gradient(90deg, var(--accent), var(--accent-2))",
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-5 rounded-md border border-line bg-surface p-3">
            <p className="text-[0.62rem] uppercase tracking-wider text-accent-2">
              Insight
            </p>
            <p className="mt-1.5 text-[0.7rem] leading-relaxed text-muted">
              Users who skip the invite step churn{" "}
              <span className="text-ink">3.1×</span> more often in week two.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
