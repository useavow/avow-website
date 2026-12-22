export function Seal({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true" className="shrink-0">
      <circle cx="13" cy="13" r="12" fill="#c8102e" />
      <path d="M7.5 13.5l3.6 3.6 7.4-8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ size = 26, className = '' }: { size?: number; className?: string }) {
  return (
    <a href="#main" className={`flex items-center gap-2.5 text-[21px] font-bold tracking-[-0.01em] no-underline ${className}`}>
      <Seal size={size} />
      Avow
    </a>
  );
}
