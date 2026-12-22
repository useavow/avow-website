import { Player } from '../player/Player';
import { Btn, wrap } from './ui';

export function Hero() {
  return (
    <>
      <div className={`${wrap} pt-14 pb-9 text-center md:pt-24`}>
        <h1 className="mx-auto mb-5 max-w-[14em] text-[36px] leading-[1.04] font-bold tracking-[-0.03em] md:text-[58px]">
          Keep every change true to the decisions behind your system
        </h1>
        <p className="mx-auto mb-8 max-w-[36em] text-lg text-mute md:text-[21px]">
          Every pull request, from a person or an AI agent, checked against the decisions your team already made.
          When a change breaks one, Avow flags the exact lines and tells the decision owner before it merges.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Btn href="#partner" kind="red">Become a design partner</Btn>
          <Btn href="#story" kind="ghost">See how it works</Btn>
        </div>
        <p className="mt-4.5 text-sm text-mute">Built for engineering teams in banking, fintech and medtech.</p>
      </div>
      <div className={`${wrap} pt-4 pb-16 md:pb-24 [--avline:var(--color-line)] [--avtrack:var(--color-line)]`}>
        <Player brand="Avow" />
      </div>
    </>
  );
}
