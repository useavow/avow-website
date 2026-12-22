import { EMAIL } from '../content';
import { Logo } from './Logo';
import { wrap } from './ui';

export function Footer() {
  return (
    <footer className="border-t border-[#222831] bg-night text-sm text-[#9aa2ae]">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-7`}>
        <Logo size={22} className="text-lg text-white" />
        <span>Pittsburgh, Pennsylvania · <a href={`mailto:${EMAIL}`} className="text-[#c9ced6]">{EMAIL}</a> · © {new Date().getFullYear()} Avow</span>
      </div>
    </footer>
  );
}
