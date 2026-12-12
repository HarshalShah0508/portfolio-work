import { Container } from "@/components/ui/layout";

/**
 * Wordmarks for fictional customer companies. Drawn as text plus a small
 * geometric mark so the strip reads as a logo row without shipping any
 * third-party trademark.
 */
const marks: Record<string, React.ReactNode> = {
  circle: (
    <span className="h-3 w-3 rounded-full border-[1.5px] border-current" />
  ),
  square: <span className="h-2.5 w-2.5 rotate-12 bg-current" />,
  triangle: (
    <span className="h-0 w-0 border-x-[6px] border-b-[10px] border-x-transparent border-b-current" />
  ),
  bars: (
    <span className="flex items-end gap-[2px]">
      <span className="block h-2 w-[3px] bg-current" />
      <span className="block h-3 w-[3px] bg-current" />
      <span className="block h-1.5 w-[3px] bg-current" />
    </span>
  ),
  ring: (
    <span className="relative h-3 w-3">
      <span className="absolute inset-0 rounded-full border-[1.5px] border-current" />
      <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current" />
    </span>
  ),
  slash: <span className="h-3.5 w-[3px] -skew-x-12 bg-current" />,
};

export type Logo = { name: string; mark: keyof typeof marks };

export function LogoStrip({
  label,
  logos,
}: {
  label: string;
  logos: Logo[];
}) {
  return (
    <div className="border-y border-line py-10">
      <Container>
        <p className="text-center font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
          {label}
        </p>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {logos.map((logo) => (
            <li
              key={logo.name}
              className="flex items-center gap-2 text-muted"
            >
              {marks[logo.mark]}
              <span className="text-[0.95rem] font-semibold tracking-tight">
                {logo.name}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
