/**
 * The SmartFlow enquiry pipeline, drawn rather than described.
 *
 * A business owner cannot read `docs/architecture.md`, and the thing they most
 * need to see is that there is an error path at all — that a failure produces
 * an alert and a log entry instead of a silently lost enquiry. So the happy
 * path runs left to right in the accent colour and the failure path drops
 * below it in a dashed warning colour, which is the one visual distinction
 * that has to survive being shrunk to a thumbnail.
 *
 * Inline SVG, so it scales into a Dribbble shot or a PDF without a raster
 * round-trip.
 */

type Node = {
  id: string;
  x: number;
  y: number;
  w: number;
  label: string;
  sub?: string;
};

const ROW = 92;
const H = 62;

const main: Node[] = [
  { id: "form", x: 16, y: ROW, w: 128, label: "Website form", sub: "React" },
  { id: "hook", x: 176, y: ROW, w: 128, label: "Webhook", sub: "n8n" },
  { id: "validate", x: 336, y: ROW, w: 128, label: "Validate", sub: "+ dedupe" },
  { id: "sheet", x: 496, y: ROW, w: 128, label: "Google Sheet", sub: "SF-1001…" },
];

const fanout: Node[] = [
  { id: "customer", x: 672, y: 16, w: 150, label: "Customer email", sub: "confirmation" },
  { id: "owner", x: 672, y: ROW, w: 150, label: "Owner alert", sub: "new enquiry" },
  { id: "report", x: 672, y: 168, w: 150, label: "Daily report", sub: "scheduled" },
];

const failure: Node[] = [
  { id: "error", x: 336, y: 256, w: 150, label: "Error workflow", sub: "any step fails" },
  { id: "admin", x: 530, y: 256, w: 150, label: "Admin alert", sub: "+ Error Log sheet" },
];

function Box({ node, tone }: { node: Node; tone: "main" | "fan" | "fail" }) {
  const stroke =
    tone === "fail" ? "var(--accent-2)" : tone === "fan" ? "var(--line)" : "var(--accent)";

  return (
    <g>
      <rect
        x={node.x}
        y={node.y}
        width={node.w}
        height={H}
        rx="8"
        fill="var(--surface)"
        stroke={stroke}
        strokeWidth="1.5"
        strokeDasharray={tone === "fail" ? "5 4" : undefined}
      />
      <text
        x={node.x + node.w / 2}
        y={node.y + 26}
        textAnchor="middle"
        className="fill-[var(--ink)] text-[13px] font-medium"
      >
        {node.label}
      </text>
      {node.sub ? (
        <text
          x={node.x + node.w / 2}
          y={node.y + 44}
          textAnchor="middle"
          className="fill-[var(--muted)] font-mono text-[10px]"
        >
          {node.sub}
        </text>
      ) : null}
    </g>
  );
}

function Arrow({ d, tone = "main" }: { d: string; tone?: "main" | "fail" }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={tone === "fail" ? "var(--accent-2)" : "var(--accent)"}
      strokeWidth="1.5"
      strokeDasharray={tone === "fail" ? "5 4" : undefined}
      markerEnd={tone === "fail" ? "url(#arrow-fail)" : "url(#arrow-main)"}
    />
  );
}

export function FlowDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 838 334"
      className={className}
      role="img"
      aria-label="Enquiry pipeline: a website form posts to an n8n webhook, which validates and de-duplicates the enquiry, writes it to a Google Sheet, then sends a customer confirmation, an owner alert and a scheduled daily report. Any failing step routes to an error workflow that alerts an admin and writes to an error log sheet."
    >
      <defs>
        <marker id="arrow-main" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 8 4 0 8z" fill="var(--accent)" />
        </marker>
        <marker id="arrow-fail" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 8 4 0 8z" fill="var(--accent-2)" />
        </marker>
      </defs>

      {/* Happy path, left to right */}
      {main.slice(0, -1).map((node, i) => (
        <Arrow
          key={node.id}
          d={`M${node.x + node.w} ${ROW + H / 2} H${main[i + 1].x - 6}`}
        />
      ))}

      {/* Fan-out from the Sheet write */}
      {fanout.map((node) => {
        const fromX = 624;
        const fromY = ROW + H / 2;
        const toY = node.y + H / 2;
        return (
          <Arrow
            key={node.id}
            d={`M${fromX} ${fromY} H${fromX + 22} V${toY} H${node.x - 6}`}
          />
        );
      })}

      {/* Failure path drops out of validation */}
      <Arrow d={`M${400} ${ROW + H} V${256 - 6}`} tone="fail" />
      <Arrow d={`M${486} ${256 + H / 2} H${524}`} tone="fail" />

      {main.map((node) => (
        <Box key={node.id} node={node} tone="main" />
      ))}
      {fanout.map((node) => (
        <Box key={node.id} node={node} tone="fan" />
      ))}
      {failure.map((node) => (
        <Box key={node.id} node={node} tone="fail" />
      ))}

      <text
        x="16"
        y="300"
        className="fill-[var(--muted)] font-mono text-[10px]"
      >
        solid — enquiry path
      </text>
      <text
        x="16"
        y="318"
        className="fill-[var(--accent-2)] font-mono text-[10px]"
      >
        dashed — failure path: nothing is lost silently
      </text>
    </svg>
  );
}
