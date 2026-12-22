/* Scene data for the example walkthrough. Each scene is static markup written here (no user data), plus a timeline of actions. */
export type Act =
  | [number, 'on', string]
  | [number, 'add', string, string]
  | [number, 'cur', number, number]
  | [number, 'click']
  | [number, 'type', string, number]
  | [number, 'count', string, number];

export interface Scene { cap: string; dur: number; html: string; acts: Act[] }

export const seal = (n: number) => `<svg width="${n}" height="${n}" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="#c8102e"/><path d="M7.5 13.5l3.6 3.6 7.4-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function buildScenes(B: string): Scene[] {
 const side=(a:number)=>`<div class="ab av-side"><div class="av-brand">${seal(24)}${B}</div><div class="av-ws"><b>Example team</b>Payments platform</div><div class="av-nav"><div class="${a==0?'on2':''}">Decision ledger</div><div class="${a==1?'on2':''}">Drift reports</div><div>Connected tools</div></div></div>`;
 const host=()=>`<div class="ab hs-top hs">payments / <b>session-export</b><em>Your existing code host</em></div><div class="ab hs-tabs hs"><span>Code</span><span>Issues</span><span class="on2">Pull requests</span><span>Actions</span></div>`;
 const rows:string[][]=[['D-014','Customer PII leaves only through the tokenization service','Priya Raman','bad','Break caught'],['D-009','Ledger never calls fraud scoring synchronously','Priya Raman','warn','Drifting'],['D-017','All outbound HTTP goes through the egress proxy','Dana Whitfield','ok','Upheld'],['D-021','Card events are idempotent by event_id','Arjun Mehta','ok','Upheld']];
 const diff:[number,string][]=[[35,'export async function exportSession(s: Session) {'],[36,'  const c = await getCustomer(s.customerId);'],[37,'  await analytics.track("session_end", {'],[38,'    sessionId: s.id,'],[39,'    userEmail: c.email,'],[40,'    userPhone: c.phone,'],[41,'    plan: c.plan,']];
 const nodes:string[][]=[['','Customer profile','email, phone tagged pii'],['','Loaded for the session','getCustomer(s.customerId)'],['bad','Copied into a raw event','userEmail, userPhone, lines 39 to 40'],['bad','Sent to an outside vendor','api.analytics-vendor.example'],['miss','Skipped: required by D-014','tokenization-svc.tokenize()']];
 const S:Scene[]=[
 {cap:`${B} reads the docs, tickets and history your team already has, and keeps a ledger of the decisions behind your system.`,dur:8000,
  html:side(0)+`<div class="ab" style="left:222px;top:28px"><p class="av-h">Decision ledger</p><div class="av-sub">Built from what the team already wrote. Each decision has an owner, sources and a check.</div></div>
  <div class="ab av-chips" data-a style="left:222px;top:100px">Reads from<span><b>Code host</b> · 14 repos</span><span><b>Design docs</b> · 112</span><span><b>Tickets</b> · 2,340</span><span><b>Chat</b> · 3 channels</span></div>
  <div class="ab av-stats" style="left:222px;top:146px"><div><b class="cnt" data-n="38">0</b>decisions in force</div><div><b class="cnt" data-n="214">0</b>pull requests checked</div><div><b style="color:#c8102e">1</b>break caught</div><div><b style="color:#9a5800">1</b>decision drifting</div></div>
  ${rows.map((r,i)=>`<div class="ab av-row r${i}" data-a style="top:${240+i*66}px"><span class="id">${r[0]}</span><span class="t">${r[1]}</span><span class="o">${r[2]}</span><span class="tg ${r[3]}">${r[4]}</span></div>`).join('')}`,
  acts:[[300,'on','.av-chips'],[500,'count','.cnt',1400],[900,'on','.r0'],[1150,'on','.r1'],[1400,'on','.r2'],[1650,'on','.r3'],[2600,'cur',560,268],[4000,'click'],[4150,'add','.r0','sel']]},
 {cap:`Anyone can ask why the system works the way it does. Every answer comes with the decision, its owner and its sources.`,dur:9000,
  html:side(0)+`<div class="ab av-in"><span class="tx" data-t="Why can't analytics get customer emails directly?"></span></div>
  <div class="ab av-ans" data-a><p><b>Because of decision D-014.</b> Since Apr 9, 2026, customer PII leaves the core only through the tokenization service, so vendors only ever see tokens.</p><p style="font-size:13px;color:#2b5a58">Owner Priya Raman · 4 sources</p></div>
  <div class="ab av-card dc" data-a style="left:222px;top:212px;width:420px;height:292px"><span style="font-family:JetBrains Mono,monospace;font-size:12.5px;color:#5a626f">D-014</span><h4 style="font-size:17px;margin-top:4px">Customer PII leaves the core only through the tokenization service</h4><div style="color:#5a626f;font-size:13.5px">A Q1 2026 vendor review found raw emails in two analytics SDKs. One exit point means one control to audit.</div><div class="av-code"><span class="k">rule</span> D-014 pii_egress
  <span class="k">when</span>     field.tag = <span class="s">"pii"</span>
  <span class="k">flows to</span> sink.external
  <span class="k">require</span>  passes tokenization-svc</div></div>
  <div class="ab av-card" style="left:662px;top:212px;width:270px;height:292px;border-color:transparent;padding:6px 0 0"><h4>Sources</h4>${[['Design doc','ADR-014, Tokenize before egress'],['Review','Q1 2026 vendor risk review'],['Chat','#payments-arch, Apr 7, 2026'],['Control','SOC 2 mapping, CC6.7']].map((s,i)=>`<div class="av-src s${i}" data-a><span>${s[0]}</span>${s[1]}</div>`).join('')}</div>`,
  acts:[[0,'cur',600,55],[500,'click'],[500,'type','.tx',2000],[2900,'on','.av-ans'],[3800,'on','.dc'],[4500,'on','.s0'],[4700,'on','.s1'],[4900,'on','.s2'],[5100,'on','.s3']]},
 {cap:`An AI coding agent opens a pull request in your code host. Tests pass. ${B} appears only as a check, and it fails: the change breaks D-014.`,dur:9500,
  html:host()+`<div class="ab hs-title hs">Send session events to the analytics vendor <span>#482</span></div>
  <div class="ab hs-meta hs"><span class="hs-open">Open</span><b style="color:#1f2328">coding-agent</b> wants to merge 1 commit into main · Dec 17, 2026</div>
  <div class="ab hs-box hs" style="top:196px">${[['Build','Successful in 2m',''],['Unit tests','214 passed',''],['Lint and type check','Successful',''],[B,'Breaks decision D-014','bad']].map((c,i)=>`<div class="hs-chk c${i} ${c[2]}" data-a><span class="st k${i} ${c[2]?'x':''}">${c[2]?'<i></i>':''}</span><b style="font-weight:${c[2]?700:400}">${c[0]}</b>${c[2]?'<span style="color:#c8102e">'+c[1]+'</span>':''}<span class="r">${c[2]?'<span class="req">Required</span><span class="det">Details</span>':c[1]}</span></div>`).join('')}
  <div class="hs-merge"><span class="a">Checks running…</span><span class="b"><b>Merging is blocked.</b> A required check failed.</span><span class="hs-btn">Merge pull request</span></div></div>`,
  acts:[[400,'on','.c0'],[650,'on','.c1'],[900,'on','.c2'],[1150,'on','.c3'],[2000,'on','.k0'],[2500,'on','.k1'],[2900,'on','.k2'],[4300,'on','.k3'],[4300,'add','.c3','fail'],[4500,'on','.hs-merge'],[5600,'cur',858,357],[7000,'click']]},
 {cap:`${B} comments on the exact lines, names the decision they break and its owner, and suggests the fix.`,dur:10000,
  html:host()+`<div class="ab hs-fn">src/analytics/session_export.ts</div>
  ${diff.map((d,i)=>`<div class="ab hs-ln ${d[0]==39||d[0]==40?'hot':''}" style="top:${140+i*24}px"><b>${d[0]}</b>+ ${d[1].replace(/</g,'&lt;')}</div>`).join('')}
  <div class="ab hs-cm hs" data-a><div style="flex:none">${seal(26)}</div><div style="flex:1"><p><b>${B.toLowerCase()}</b> <span class="bb">bot</span> <span style="color:#57606a">commented on lines 39 to 40</span></p><p class="cm" data-t="This sends customer.email and customer.phone, both tagged PII, to an outside analytics vendor without the tokenization service. That breaks D-014, owned by Priya Raman since Apr 9, 2026."></p><div class="hs-sug" data-a><div>Suggested change</div><pre>    userEmail: await tokenize(c.email),
    userPhone: await tokenize(c.phone),</pre></div><div class="hs-links" data-a><span>Why? View details in ${B}</span><span>Ask Priya for an exception</span></div></div></div>`,
  acts:[[0,'cur',760,520],[1000,'on','.hs-ln.hot'],[2000,'on','.hs-cm'],[2400,'type','.cm',2600],[5400,'on','.hs-sug'],[6300,'on','.hs-links'],[7400,'cur',150,500],[8400,'click']]},
 {cap:`Here is why: customer email and phone were headed to an outside vendor, skipping the tokenization step the team decided on.`,dur:9000,
  html:side(0)+`<div class="ab" style="left:222px;top:26px"><div style="font-family:JetBrains Mono,monospace;font-size:12.5px;color:#5a626f">Check details · pull request #482</div><p class="av-h" style="font-size:24px;margin-top:4px">How customer data reaches the vendor</p></div>
  ${nodes.map((n,i)=>(i<4?`<div class="ab av-vl ${i>=1&&i<3?'bad':''} v${i}" data-a style="top:${128+i*76}px;height:60px"></div>`:'')+`<div class="ab av-node ${n[0]} n${i}" data-a style="top:${110+i*76}px"><span class="d"></span><div><b>${n[1]}</b><code>${n[2]}</code></div></div>`).join('')}
  <div class="ab av-card k" data-a style="left:640px;top:110px;width:292px"><h4>How ${B} knows</h4><div style="display:flex;flex-direction:column;gap:10px;color:#2b3038">
  <div>Field tags come from the team's own schema.</div><div>D-014 is a rule, so the same change always gets the same answer.</div><div>The path comes from following data through the changed code.</div></div></div>`,
  acts:[[300,'on','.n0'],[900,'on','.v0'],[1300,'on','.n1'],[1900,'on','.v1'],[2300,'on','.n2'],[2900,'on','.v2'],[3300,'on','.n3'],[3900,'on','.v3'],[4300,'on','.n4'],[5300,'on','.k']]},
 {cap:`The decision owner gets one report a week: what broke, what was stopped, and which decisions are drifting.`,dur:11000,
  html:side(1)+`<div class="ab av-mail" data-a><div class="hd"><b>Decision drift, week of Dec 14, 2026</b> · to Priya Raman · Fri, Dec 18</div>
  <p class="av-h" style="font-size:22px;margin-bottom:12px">One decision needs you. One break was stopped.</p>
  <div class="av-bars"><div class="av-bar p"><span>By people</span><div><span></span></div><b>153</b></div><div class="av-bar ai q"><span>By AI agents</span><div><span></span></div><b>61</b></div></div>
  <div class="av-it need i0" data-a><span class="tg warn">Needs your decision</span> <b style="margin-left:6px">D-009</b><p>Three pull requests added a synchronous fraud call behind a flag. Keep the decision, or revise it with Arjun.</p></div>
  <div class="av-it i1" data-a><span class="tg bad">Stopped before merge</span> <b style="margin-left:6px">D-014</b><p>#482 would have sent raw customer email and phone to a vendor. Sam switched to tokens on Dec 18.</p></div></div>
  <div class="ab av-end" data-a><div class="nm">${seal(52)}${B}</div><p>Every change, checked against the decisions behind your system.</p><small>Example walkthrough. Names and numbers are illustrative.</small></div>`,
  acts:[[300,'on','.av-mail'],[1100,'on','.av-bars'],[2200,'on','.i0'],[3100,'on','.i1'],[7200,'on','.av-end']]}
 ];
 return S;
}
