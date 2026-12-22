import { nav } from '../content';
import { Logo } from './Logo';
import { Btn, wrap } from './ui';

export function Header() {
  return (
    <>
      <a href="#main" className="absolute -left-[9999px] top-2 z-20 rounded-lg bg-ink px-3.5 py-2 text-bg focus:left-3">Skip to content</a>
      <div className="bg-ink px-6 py-2.5 text-center text-[14.5px] text-bg">
        Avow is taking on a few design partner teams for early 2027.
        <a href="#partner" className="ml-1.5 font-semibold whitespace-nowrap">Apply</a>
      </div>
      <header className="sticky top-0 z-10 border-b border-line bg-bg">
        <div className={`${wrap} flex h-16 items-center gap-7`}>
          <Logo />
          <nav aria-label="Sections" className="hidden gap-6 text-[15px] lg:flex">
            {nav.map(n => <a key={n.href} href={n.href} className="text-mute no-underline hover:text-ink">{n.label}</a>)}
          </nav>
          <div className="ml-auto hidden sm:block"><Btn href="#partner">Become a design partner</Btn></div>
        </div>
      </header>
    </>
  );
}
