export function Seal({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <circle cx="13" cy="13" r="12" fill="#c8102e" />
      <path d="M7.5 13.5l3.6 3.6 7.4-8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ size = 26, label = true }: { size?: number; label?: boolean }) {
  return (
    <a className="logo" href="#main" aria-label={label ? 'Avow home' : undefined}>
      <Seal size={size} />
      Avow
    </a>
  );
}
