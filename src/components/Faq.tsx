import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useId, useState } from 'react';
import { faq } from '../content';
import { H2, Section } from './ui';

/* Accordion: the panel animates its row height from 0fr to 1fr, so no height is measured in JS. */
function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="border-b border-line">
      <h3 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-p`}
          id={`${id}-b`}
          onClick={() => setOpen(o => !o)}
          className="flex w-full cursor-pointer items-center justify-between gap-4 bg-transparent py-5 text-left text-lg font-semibold text-ink md:text-[19px]"
        >
          {q}
          <FontAwesomeIcon icon={faChevronDown} className={`shrink-0 text-sm text-mute transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      </h3>
      <div
        id={`${id}-p`}
        role="region"
        aria-labelledby={`${id}-b`}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="m-0 pb-5 text-mute">{a}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq() {
  return (
    <Section id="faq">
      <div className="max-w-[820px]">
        <H2 className="mb-6">Questions teams ask</H2>
        <div className="border-t border-line">
          {faq.map(f => <Item key={f.q} q={f.q} a={f.a} />)}
        </div>
      </div>
    </Section>
  );
}
