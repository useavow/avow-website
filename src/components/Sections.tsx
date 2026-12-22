import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faBook, faCodePullRequest, faEnvelopeOpenText, faListCheck, faMagnifyingGlass, faServer } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { compareCols, compareRows, EMAIL, features, partnerFit, security, tools, trio, type FeatureIcon } from '../content';
import { Btn, Eyebrow, H2, Lead, Section } from './ui';

const card = 'rounded-2xl border border-line bg-bg p-6';

export function Trio() {
  return (
    <Section>
      <Eyebrow>You stay in charge</Eyebrow>
      <H2>It flags. People decide.</H2>
      <Lead>Avow never changes your code or merges anything. It tells the right person, with the evidence.</Lead>
      <div className="grid gap-8 md:grid-cols-3 md:gap-10">
        {trio.map(t => (
          <div key={t.title} className="border-t-2 border-ink pt-4.5">
            <h3 className="mb-2 text-xl font-bold tracking-[-0.01em]">{t.title}</h3>
            <p className="m-0 text-[16.5px] text-mute">{t.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

const icons: Record<FeatureIcon, IconDefinition> = {
  ledger: faBook, check: faCodePullRequest, search: faMagnifyingGlass,
  confirm: faListCheck, mail: faEnvelopeOpenText, lock: faServer,
};

export function Features() {
  return (
    <Section id="features" soft>
      <Eyebrow>Product</Eyebrow>
      <H2>What Avow does</H2>
      <Lead>Six pieces around one ledger. Some work today in our prototype, the rest we're building with design partners.</Lead>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map(f => (
          <div key={f.title} className={`${card} flex flex-col items-start`}>
            <div className="mb-5 flex w-full items-center justify-between gap-3">
              <span className={`grid size-11 place-items-center rounded-xl text-lg ${f.built ? 'bg-ink text-bg' : 'border border-line bg-soft text-ink'}`}>
                <FontAwesomeIcon icon={icons[f.icon]} fixedWidth />
              </span>
              <span className={`rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold ${f.built ? 'bg-teal/15 text-teal' : 'border border-line bg-soft text-mute'}`}>
                {f.built ? 'Working in the prototype' : 'In development'}
              </span>
            </div>
            <h3 className="mb-2 text-xl font-bold tracking-[-0.01em]">{f.title}</h3>
            <p className="m-0 text-[16.5px] text-mute">{f.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Security() {
  return (
    <Section id="security">
      <Eyebrow>What you get along the way</Eyebrow>
      <H2>Security and an audit trail come with it</H2>
      <Lead>Many of the decisions that matter most are about security: where customer data may go, what may call out to the internet, which libraries are allowed near payments. Check every change against them and you catch the careless agent and the compromised one too.</Lead>
      <div className="mb-7 grid gap-4 md:grid-cols-3">
        {security.map(s => (
          <div key={s.kind} className={card}>
            <span className="font-mono text-[12.5px] text-mute">{s.kind}</span>
            <h3 className="mt-1.5 mb-2 text-[19px] font-bold tracking-[-0.01em]">{s.title}</h3>
            <p className="m-0 text-base text-mute">{s.body}</p>
            <span className="mt-3.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-sealt before:size-[7px] before:rounded-full before:bg-current before:content-['']">Checked on every pull request</span>
          </div>
        ))}
      </div>
      <p className="m-0 max-w-[44em] text-base text-mute">Every result names the decision it applied, so you also get a record of why each change passed or failed. Avow isn't a vulnerability scanner and works next to the ones you have: scanners look for known bad patterns, Avow checks the choices your own team made.</p>
    </Section>
  );
}

export function Tools() {
  return (
    <Section soft>
      <Eyebrow>Works with your tools</Eyebrow>
      <H2>Reads what your team already wrote</H2>
      <Lead>Connections we plan to build first, starting with what our design partners use.</Lead>
      <div className="flex flex-wrap gap-2.5">
        {tools.map(t => <span key={t} className="rounded-full border border-line bg-bg px-4.5 py-2 text-[15.5px] font-semibold">{t}</span>)}
      </div>
    </Section>
  );
}

export function Compare() {
  const cell = 'border-b border-line px-4 py-3.5 text-left align-top text-[15.5px]';
  const us = 'bg-seal/7';
  return (
    <Section id="compare">
      <Eyebrow>Why Avow</Eyebrow>
      <H2>Review checks the code. Avow checks the reasons.</H2>
      <Lead>Where it fits beside what your team does today.</Lead>
      <div className="overflow-x-auto rounded-2xl border border-line bg-bg">
        <table className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr className="text-sm text-mute">
              <th scope="col" className={cell}><span className="sr-only">Question</span></th>
              {compareCols.map(c => <th key={c} scope="col" className={`${cell} font-semibold`}>{c}</th>)}
              <th scope="col" className={`${cell} ${us} font-semibold text-sealt`}>Avow</th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child>*]:border-b-0">
            {compareRows.map(r => (
              <tr key={r.q}>
                <th scope="row" className={`${cell} font-semibold`}>{r.q}</th>
                {r.cells.map((c, i) => <td key={i} className={cell}>{c}</td>)}
                <td className={`${cell} ${us} font-semibold`}>{r.us}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

export function Partner() {
  return (
    <Section id="partner" soft>
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-16">
        <div>
          <Eyebrow>Design partners</Eyebrow>
          <H2>Shape what Avow checks first</H2>
          <Lead className="!mb-6">We're looking for a small number of teams to build with in early 2027.</Lead>
          <ul className="m-0 list-disc space-y-2.5 pl-5 text-mute">{partnerFit.map(p => <li key={p}>{p}</li>)}</ul>
        </div>
        <div className={`${card} p-7`}>
          <b>Write to the founders</b>
          <div className="mt-2 mb-4.5 font-mono text-lg [overflow-wrap:anywhere]">{EMAIL}</div>
          <Btn href={`mailto:${EMAIL}?subject=Design%20partner`} kind="red">Email us</Btn>
          <small className="mt-3.5 block text-[13.5px] text-mute">Tell us your team size and one decision you can't afford to lose.</small>
        </div>
      </div>
    </Section>
  );
}

export function Close() {
  return (
    <Section dark className="text-center">
      <H2 className="mx-auto text-white">Show us one decision your team can't afford to lose</H2>
      <p className="mx-auto mb-7.5 max-w-[34em] text-lg text-[#b9c0ca] md:text-[19px]">We'll turn it into a check and run it against your recent pull requests.</p>
      <div className="flex justify-center"><Btn href="#partner" kind="white">Become a design partner</Btn></div>
    </Section>
  );
}
