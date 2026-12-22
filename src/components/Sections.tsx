import type { ReactElement } from 'react';
import { compareCols, compareRows, EMAIL, faq, features, partnerFit, security, statusNext, statusNow, tools, trio, type FeatureIcon } from '../content';

export function Trio() {
  return (
    <section>
      <div className="wrap">
        <p className="eyebrow">You stay in charge</p>
        <h2>It flags. People decide.</h2>
        <p className="lead">Avow never changes your code or merges anything. It tells the right person, with the evidence.</p>
        <div className="trio">
          {trio.map(t => <div key={t.title}><h3>{t.title}</h3><p>{t.body}</p></div>)}
        </div>
      </div>
    </section>
  );
}

const icons: Record<FeatureIcon, ReactElement> = {
  ledger: <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect x="6" y="5" width="24" height="26" rx="4" fill="currentColor" /><path d="M11 13h14M11 18h14M11 23h9" stroke="var(--bg)" strokeWidth="2" strokeLinecap="round" /></svg>,
  check: <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="14" fill="#c8102e" /><path d="M12 12l12 12M24 12L12 24" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>,
  search: <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M23.5 23.5L31 31" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>,
  confirm: <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect x="6" y="5" width="24" height="26" rx="4" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M12 14l4 4 8-8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  mail: <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect x="5" y="8" width="26" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M6 10l12 9 12-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /></svg>,
  lock: <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect x="7" y="15" width="22" height="16" rx="3" fill="currentColor" /><path d="M12 15v-4a6 6 0 0 1 12 0v4" fill="none" stroke="currentColor" strokeWidth="3" /></svg>,
};

export function Features() {
  return (
    <section id="features" className="soft">
      <div className="wrap">
        <p className="eyebrow">Product</p>
        <h2>What Avow does</h2>
        <p className="lead">Six pieces around one ledger. Some work today in our prototype, the rest we're building with design partners.</p>
        <div className="grid">
          {features.map(f => (
            <div key={f.title}>
              {icons[f.icon]}
              <span className={f.built ? 'tag now' : 'tag next'}>{f.built ? 'Working in the prototype' : 'In development'}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Security() {
  return (
    <section id="security">
      <div className="wrap">
        <p className="eyebrow">What you get along the way</p>
        <h2>Security and an audit trail come with it</h2>
        <p className="lead">Many of the decisions that matter most are about security: where customer data may go, what may call out to the internet, which libraries are allowed near payments. Check every change against them and you catch the careless agent and the compromised one too.</p>
        <div className="sec">
          {security.map(s => (
            <div key={s.kind}>
              <span className="k">{s.kind}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <span className="v">Checked on every pull request</span>
            </div>
          ))}
        </div>
        <p className="aside">Every result names the decision it applied, so you also get a record of why each change passed or failed. Avow isn't a vulnerability scanner and works next to the ones you have: scanners look for known bad patterns, Avow checks the choices your own team made.</p>
      </div>
    </section>
  );
}

export function Status() {
  return (
    <section id="status" className="soft">
      <div className="wrap">
        <p className="eyebrow">Status</p>
        <h2>Where Avow is today</h2>
        <p className="lead">We'd rather show you a short honest list than a long promise.</p>
        <div className="status">
          <div><h3>Working now</h3><ul>{statusNow.map(s => <li key={s}>{s}</li>)}</ul></div>
          <div className="nx"><h3>Building next, with design partners</h3><ul>{statusNext.map(s => <li key={s}>{s}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}

export function Tools() {
  return (
    <section>
      <div className="wrap">
        <p className="eyebrow">Works with your tools</p>
        <h2>Reads what your team already wrote</h2>
        <p className="lead">Connections we plan to build first, starting with what our design partners use.</p>
        <div className="tools">{tools.map(t => <span key={t}>{t}</span>)}</div>
      </div>
    </section>
  );
}

export function Compare() {
  return (
    <section id="compare" className="soft">
      <div className="wrap">
        <p className="eyebrow">Why Avow</p>
        <h2>Review checks the code. Avow checks the reasons.</h2>
        <p className="lead">Where it fits beside what your team does today.</p>
        <div className="cmp">
          <table>
            <thead>
              <tr>
                <th scope="col"><span className="skipt">Question</span></th>
                {compareCols.map(c => <th key={c} scope="col">{c}</th>)}
                <th scope="col" className="us">Avow</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map(r => (
                <tr key={r.q}>
                  <th scope="row">{r.q}</th>
                  {r.cells.map((c, i) => <td key={i}>{c}</td>)}
                  <td className="us y">{r.us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function Partner() {
  return (
    <section id="partner">
      <div className="wrap partner">
        <div>
          <p className="eyebrow">Design partners</p>
          <h2>Shape what Avow checks first</h2>
          <p className="lead">We're looking for a small number of teams to build with in early 2027.</p>
          <ul>{partnerFit.map(p => <li key={p}>{p}</li>)}</ul>
        </div>
        <div className="box">
          <b>Write to the founders</b>
          <div className="mail">{EMAIL}</div>
          <a className="btn r" href={`mailto:${EMAIL}?subject=Design%20partner`}>Email us</a>
          <small>Tell us your team size and one decision you can't afford to lose.</small>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="soft">
      <div className="wrap faq">
        <h2>Questions teams ask</h2>
        {faq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </div>
    </section>
  );
}

export function Close() {
  return (
    <section className="close">
      <div className="wrap">
        <h2>Show us one decision your team can't afford to lose</h2>
        <p>We'll turn it into a check and run it against your recent pull requests.</p>
        <div className="row"><a className="btn p" href="#partner">Become a design partner</a></div>
      </div>
    </section>
  );
}
