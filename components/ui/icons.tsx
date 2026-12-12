const paths: Record<string, React.ReactNode> = {
  // Pulsegrid
  funnel: <path d="M3 4h18l-7 8v7l-4 2v-9L3 4Z" />,
  cohort: (
    <>
      <circle cx="8" cy="8" r="3.2" />
      <circle cx="16" cy="16" r="3.2" />
      <path d="M11 8h3a2 2 0 0 1 2 2v3" />
    </>
  ),
  replay: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M10.3 9.2 15 12l-4.7 2.8V9.2Z" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3.5a5.5 5.5 0 0 0-5.5 5.5c0 4-1.5 5.5-1.5 5.5h14s-1.5-1.5-1.5-5.5A5.5 5.5 0 0 0 12 3.5Z" />
      <path d="M10.2 18a2 2 0 0 0 3.6 0" />
    </>
  ),
  sql: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
      <path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
      <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.2 5 6v5.5c0 4.3 3 7.6 7 9.3 4-1.7 7-5 7-9.3V6l-7-2.8Z" />
      <path d="M9.2 12.2 11.4 14.4 15 10.4" />
    </>
  ),

  // Ledgerly
  invoice: (
    <>
      <path d="M6 3.5h12v17l-2.4-1.6-2.4 1.6-2.4-1.6-2.4 1.6L6 20.5v-17Z" />
      <path d="M9.5 8.5h5M9.5 12h5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.2V12l3.2 2" />
    </>
  ),
  bank: (
    <>
      <path d="M3.5 9.5 12 4.5l8.5 5" />
      <path d="M5.5 9.5v8M10 9.5v8M14 9.5v8M18.5 9.5v8" />
      <path d="M3.5 20.5h17" />
    </>
  ),
  repeat: (
    <>
      <path d="M4.5 10.5A5.5 5.5 0 0 1 10 5h8" />
      <path d="M15.5 2.5 18 5l-2.5 2.5" />
      <path d="M19.5 13.5A5.5 5.5 0 0 1 14 19H6" />
      <path d="M8.5 21.5 6 19l2.5-2.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.6 12h16.8" />
      <path d="M12 3.5c2.2 2.3 3.4 5.3 3.4 8.5s-1.2 6.2-3.4 8.5c-2.2-2.3-3.4-5.3-3.4-8.5S9.8 5.8 12 3.5Z" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10" width="15" height="10.5" rx="2.2" />
      <path d="M8.2 10V7.6a3.8 3.8 0 0 1 7.6 0V10" />
    </>
  ),

  // Draftwise
  pen: (
    <>
      <path d="m4 20 1.2-4.2L16 5a2.3 2.3 0 0 1 3.2 3.2L8.2 18.8 4 20Z" />
      <path d="m14.4 6.6 3 3" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18.5 10.2 12.6 4.5 10.8 10.2 9 12 3.5Z" />
      <path d="M18.5 16.5 19.2 18.8 21.5 19.5 19.2 20.2 18.5 22.5 17.8 20.2 15.5 19.5 17.8 18.8 18.5 16.5Z" />
    </>
  ),
  brain: (
    <>
      <path d="M9.5 4.5A3 3 0 0 0 6.6 8a3 3 0 0 0-1.1 5.4A3 3 0 0 0 8 19a3 3 0 0 0 4 .6V4.9a3 3 0 0 0-2.5-.4Z" />
      <path d="M14.5 4.5A3 3 0 0 1 17.4 8a3 3 0 0 1 1.1 5.4A3 3 0 0 1 16 19a3 3 0 0 1-4 .6" />
    </>
  ),
  chat: (
    <>
      <path d="M20.5 12.5c0 3.9-3.8 7-8.5 7a9.8 9.8 0 0 1-2.8-.4L4.5 20.5l1.3-3.5a6.6 6.6 0 0 1-2.3-4.9c0-3.9 3.8-7 8.5-7s8.5 3.1 8.5 7Z" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3.5 3.5 8 12 12.5 20.5 8 12 3.5Z" />
      <path d="m3.5 12.5 8.5 4.5 8.5-4.5" />
      <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" />
      <path d="M16 5.8a3.2 3.2 0 0 1 0 5.6" />
      <path d="M17 14.6a5.5 5.5 0 0 1 3.5 4.9" />
    </>
  ),
};

export type IconName = keyof typeof paths;

export function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
