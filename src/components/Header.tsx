import { nav } from '../content';
import { Logo } from './Logo';

export function Header() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="ann">
        Avow is taking on a few design partner teams for early 2027.<a href="#partner">Apply</a>
      </div>
      <header>
        <div className="wrap">
          <Logo />
          <nav aria-label="Sections">
            {nav.map(n => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <div className="hr"><a className="btn p" href="#partner">Become a design partner</a></div>
        </div>
      </header>
    </>
  );
}
