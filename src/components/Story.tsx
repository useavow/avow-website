import type { ReactNode } from 'react';
import { story } from '../content';
import { Eyebrow, H2, Lead, Section } from './ui';

const k = 'font-mono text-[12.5px] text-mute';
const small = 'mt-1 text-[13.5px] text-mute';
const ok = 'font-semibold text-teal';
const minis: ReactNode[] = [
  <><span className={k}>D-014 · in the ledger</span><br /><b>PII leaves only through tokenization</b><div className={small}>One owner · 4 sources · checked on every pull request</div></>,
  <><span className={k}>#482 · coding agent</span><br /><b>Send session events to the analytics vendor</b><div className={small}><span className={ok}>Build passed</span> · <span className={ok}>All tests passed</span></div></>,
  <><span className="font-semibold text-sealt">Breaks decision D-014</span><br /><code>userEmail: c.email</code> → outside vendor<div className={small}>Suggested: <code>tokenize(c.email)</code></div></>,
  <><span className={ok}>All checks passed</span><br /><b>Merged into main</b></>,
  <><b>One decision needs you. One break was stopped.</b><div className={small}>Every pull request checked, from people and AI agents</div></>,
];

export function Story() {
  return (
    <Section id="story" soft>
      <Eyebrow>How it works</Eyebrow>
      <H2>One decision, eight months later</H2>
      <Lead>An example of one decision's life, from the design doc to the owner's weekly report. Nobody on the team opened a new tool.</Lead>
      <ol className="m-0 list-none p-0">
        {story.map((e, i) => {
          const last = i === story.length - 1;
          return (
            <li key={e.when} className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 md:grid-cols-[150px_28px_minmax(0,1fr)_minmax(0,1fr)] md:gap-x-6">
              <div className="col-start-2 row-start-1 font-mono text-[13.5px] text-mute md:col-start-1 md:pt-1.5 md:text-right">{e.when}</div>
              <div className="col-start-1 row-span-3 row-start-1 flex flex-col items-center md:col-start-2 md:row-span-1">
                <i className={`mt-2 size-3.5 shrink-0 rounded-full border-[3px] ${e.hot ? 'border-seal bg-seal' : 'border-ink bg-bg'}`} />
                {!last && <b className="w-0.5 flex-1 bg-line" />}
              </div>
              <div className="col-start-2 pb-3 md:col-start-3 md:row-start-1 md:pb-11">
                <h3 className="mb-1.5 text-[22px] font-bold tracking-[-0.01em]">{e.title}</h3>
                <p className="m-0 text-mute">{e.body}</p>
              </div>
              <div className="col-start-2 mb-9 rounded-2xl border border-line bg-bg px-4 py-3.5 text-sm shadow-[0_8px_24px_rgba(10,14,20,.06)] md:col-start-4 md:row-start-1 md:mb-11">
                {minis[i]}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
