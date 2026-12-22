import { EMAIL } from '../content';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Logo size={22} label={false} />
        <span>Pittsburgh, Pennsylvania · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · © {new Date().getFullYear()} Avow</span>
      </div>
    </footer>
  );
}
