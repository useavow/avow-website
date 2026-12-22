import { useEffect, useRef } from 'react';
import { createPlayer } from './engine';
import './player.css';

/* React shell for the walkthrough. The animation itself runs in engine.ts so React never re-renders per frame. */
export function Player({ brand = 'Avow' }: { brand?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const p = createPlayer(ref.current, { brand });
    return () => p.destroy();
  }, [brand]);
  return <div ref={ref} />;
}
