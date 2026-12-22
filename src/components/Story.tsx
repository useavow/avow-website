import type { ReactNode } from 'react';
import { story } from '../content';

const minis: ReactNode[] = [
  <><span className="k">D-014 · in the ledger</span><br /><b>PII leaves only through tokenization</b><div className="small">One owner · 4 sources · checked on every pull request</div></>,
  <><span className="k">#482 · coding agent</span><br /><b>Send session events to the analytics vendor</b><div className="small"><span className="ok">Build passed</span> · <span className="ok">All tests passed</span></div></>,
  <><span className="bad">Breaks decision D-014</span><br /><code>userEmail: c.email</code> → outside vendor<div className="small">Suggested: <code>tokenize(c.email)</code></div></>,
  <><span className="ok">All checks passed</span><br /><b>Merged into main</b></>,
  <><b>One decision needs you. One break was stopped.</b><div className="small">Every pull request checked, from people and AI agents</div></>,
];

export function Story() {
  return (
    <section id="story" className="soft">
      <div className="wrap">
        <p className="eyebrow">How it works</p>
        <h2>One decision, eight months later</h2>
        <p className="lead">An example of one decision's life, from the design doc to the owner's weekly report. Nobody on the team opened a new tool.</p>
        <div className="time">
          {story.map((e, i) => (
            <div key={e.when} className={e.hot ? 'ev hot' : 'ev'}>
              <div className="when">{e.when}</div>
              <div className="rail"><i /><b /></div>
              <div className="tx"><h3>{e.title}</h3><p>{e.body}</p></div>
              <div className="mini">{minis[i]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
