import type { ReactNode } from 'react';

/* One page width and one side padding for every section: 24px on phones, more on wider screens. */
export const wrap = 'mx-auto w-full max-w-[1200px] px-6 sm:px-8 lg:px-12';

export function Section({ id, soft, dark, className = '', children }: { id?: string; soft?: boolean; dark?: boolean; className?: string; children: ReactNode }) {
  const bg = dark ? 'bg-night text-white' : soft ? 'bg-soft' : '';
  return (
    <section id={id} className={`py-16 md:py-24 ${bg} ${className}`}>
      <div className={wrap}>{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-[15px] font-semibold text-sealt">{children}</p>;
}

export function H2({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`mb-4 max-w-[18em] text-[30px] leading-[1.08] font-bold tracking-[-0.025em] md:text-[44px] ${className}`}>{children}</h2>;
}

export function Lead({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`mb-10 max-w-[38em] text-lg text-mute md:mb-11 md:text-[19px] ${className}`}>{children}</p>;
}

type Kind = 'primary' | 'red' | 'ghost' | 'white';
const kinds: Record<Kind, string> = {
  primary: 'bg-ink text-bg border-ink',
  red: 'bg-seal text-white border-seal',
  ghost: 'bg-transparent text-ink border-line',
  white: 'bg-white text-night border-white',
};
export function Btn({ href, kind = 'primary', className = '', children }: { href: string; kind?: Kind; className?: string; children: ReactNode }) {
  return (
    <a href={href} className={`inline-flex min-h-[46px] items-center justify-center rounded-full border px-5 py-2.5 text-[15.5px] font-semibold no-underline transition-opacity hover:opacity-90 ${kinds[kind]} ${className}`}>
      {children}
    </a>
  );
}
