/*
 * The example walkthrough player. It runs outside React on purpose: one
 * requestAnimationFrame loop that only ticks while the player is playing,
 * on screen and in a visible tab. Only the current scene is laid out,
 * progress bars are CSS animations, and the cursor moves with transforms.
 */
import { buildScenes, type Act } from './scenes';

export interface PlayerOptions { brand?: string; autoplay?: boolean }
export interface PlayerHandle { play(): void; pause(): void; destroy(): void }

export function createPlayer(root: HTMLElement, opt: PlayerOptions = {}): PlayerHandle {
  const B = opt.brand ?? 'Avow';
  const S = buildScenes(B);
  const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  root.classList.add('avp');
  root.innerHTML = `<div class="avp-box" role="img" aria-label="Example walkthrough of ${B}: a decision, a pull request that breaks it, the check that catches it, and the owner's weekly report"><div class="avp-st" aria-hidden="true">${S.map((s, i) => `<div class="avp-sc" data-i="${i}">${s.html}</div>`).join('')}<div class="av-cur"><svg width="22" height="22" viewBox="0 0 22 22"><path d="M3 2l14 8-6.2 1.6L8 18z" fill="#0e1116" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg></div></div><span class="avp-tag">Example walkthrough</span></div>
 <p class="avp-cap"><i></i><span></span></p>
 <div class="avp-ctl"><button type="button" class="pp" aria-label="Pause">❚❚</button><div class="avp-dots">${S.map((_, i) => `<button type="button" aria-label="Scene ${i + 1}"><span><i></i></span></button>`).join('')}</div><button type="button" class="cc" aria-pressed="true">Captions on</button></div>`;

  const $ = <T extends Element>(s: string) => root.querySelector<T>(s)!;
  const st = $<HTMLElement>('.avp-st'), box = $<HTMLElement>('.avp-box'), cur = $<HTMLElement>('.av-cur');
  const cap = $<HTMLElement>('.avp-cap span'), capn = $<HTMLElement>('.avp-cap i'), pp = $<HTMLButtonElement>('.pp');
  const cc = $<HTMLButtonElement>('.cc');
  const dots = [...root.querySelectorAll<HTMLButtonElement>('.avp-dots button')];
  const scs = [...root.querySelectorAll<HTMLElement>('.avp-sc')];

  let scale = 0;
  const fit = () => { const k = box.clientWidth / 960; if (k !== scale) { scale = k; st.style.transform = `scale(${k})`; } };
  const ro = new ResizeObserver(fit); ro.observe(box); fit();

  let si = 0, el = 0, last = 0, raf = 0, visible = true, done: boolean[] = [];
  let playing = !rm && opt.autoplay !== false;

  const q = (s: string) => scs[si].querySelectorAll<HTMLElement>(s);
  const reset = (i: number) => {
    const sc = scs[i];
    sc.querySelectorAll('.on,.sel,.fail').forEach(e => e.classList.remove('on', 'sel', 'fail'));
    sc.querySelectorAll<HTMLElement>('[data-t]').forEach(e => { e.textContent = ''; });
    sc.querySelectorAll<HTMLElement>('.cnt').forEach(e => { e.textContent = '0'; });
  };
  const setText = (e: HTMLElement, t: string) => { if (e.textContent !== t) e.textContent = t; };

  /* Returns true once the action has finished. */
  const apply = (a: Act, t: number, final: boolean): boolean => {
    switch (a[1]) {
      case 'on': q(a[2]).forEach(e => e.classList.add('on')); return true;
      case 'add': q(a[2]).forEach(e => e.classList.add(a[3])); return true;
      case 'cur': cur.style.transform = `translate3d(${a[2]}px,${a[3]}px,0)`; return true;
      case 'click':
        if (!final) { cur.classList.remove('clk'); void cur.offsetWidth; cur.classList.add('clk'); }
        return true;
      case 'type': {
        const f = final ? 1 : Math.min(1, (t - a[0]) / a[3]);
        q(a[2]).forEach(e => { const s = e.dataset.t ?? ''; setText(e, s.slice(0, Math.round(s.length * f))); });
        return f >= 1;
      }
      case 'count': {
        const f = final ? 1 : Math.min(1, (t - a[0]) / a[3]);
        q(a[2]).forEach(e => setText(e, String(Math.round(Number(e.dataset.n) * f))));
        return f >= 1;
      }
    }
  };

  const live = () => playing && visible && !document.hidden;
  const bar = () => {
    dots.forEach((d, k) => { d.classList.toggle('d', k < si); d.classList.remove('c'); });
    const d = dots[si];
    if (rm || (!playing && el === 0)) { d.classList.add('d'); return; }
    const i = d.querySelector<HTMLElement>('i')!;
    i.style.animationDuration = `${S[si].dur}ms`;
    i.style.animationDelay = `${-el}ms`;
    void i.offsetWidth;
    d.classList.add('c');
  };
  const tick = () => { S[si].acts.forEach((a, k) => { if (!done[k] && el >= a[0] && apply(a, el, false)) done[k] = true; }); };
  const finish = () => { S[si].acts.forEach(a => apply(a, 1e9, true)); };
  const show = (i: number, still = false) => {
    reset(si); si = i; el = 0; done = [];
    scs.forEach((s, k) => s.classList.toggle('cur', k === i));
    reset(i);
    cap.textContent = S[i].cap;
    capn.textContent = `${i + 1} / ${S.length}`;
    if (still) { finish(); done = S[i].acts.map(() => true); el = S[i].dur - 1; } else tick();
    bar();
  };
  const loop = (now: number) => {
    raf = 0;
    if (!live()) return;
    el += Math.min(64, now - (last || now));
    last = now;
    if (el >= S[si].dur) show((si + 1) % S.length); else tick();
    raf = requestAnimationFrame(loop);
  };
  const sync = () => {
    const on = live();
    root.classList.toggle('paused', !on);
    if (on && !raf) { last = 0; bar(); raf = requestAnimationFrame(loop); }
  };
  const setPlay = (p: boolean) => {
    playing = p && !rm;
    pp.textContent = playing ? '❚❚' : '▶';
    pp.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    sync();
  };

  const onPP = () => setPlay(!playing);
  const onBox = () => setPlay(!playing);
  const onCC = () => {
    const off = root.classList.toggle('nocap');
    cc.textContent = off ? 'Captions off' : 'Captions on';
    cc.setAttribute('aria-pressed', String(!off));
  };
  const dotHandlers = dots.map((_, k) => () => { show(k, rm || !playing); sync(); });

  pp.addEventListener('click', onPP);
  box.addEventListener('click', onBox);
  cc.addEventListener('click', onCC);
  dots.forEach((d, k) => d.addEventListener('click', dotHandlers[k]));
  const io = new IntersectionObserver(es => { visible = es[es.length - 1].isIntersecting; sync(); }, { threshold: 0.15 });
  io.observe(box);
  document.addEventListener('visibilitychange', sync);

  show(rm ? 2 : 0, rm);
  setPlay(playing);

  return {
    play: () => setPlay(true),
    pause: () => setPlay(false),
    destroy: () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0; playing = false;
      ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      root.innerHTML = '';
      root.classList.remove('avp', 'paused', 'nocap');
    },
  };
}
