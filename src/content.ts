/* All page copy that repeats lives here. One-off headings stay in the components. */

export const BRAND = 'Avow';
export const EMAIL = 'hello@useavow.com';

export const nav = [
  { href: '#story', label: 'How it works' },
  { href: '#features', label: 'Product' },
  { href: '#security', label: 'Security' },
  { href: '#status', label: 'Status' },
  { href: '#faq', label: 'FAQ' },
];

export interface StoryEvent { when: string; title: string; body: string; hot?: boolean }
export const story: StoryEvent[] = [
  { when: 'Apr 9', title: 'The team makes a decision', body: "After a vendor review, the platform team decides customer PII only leaves through the tokenization service. It's written up in a design doc and a chat thread." },
  { when: 'Dec 17, 10:42 AM', title: 'An AI agent opens a pull request', body: 'It sends session analytics to a new vendor. The build is green and every test passes. A busy reviewer would likely approve it.' },
  { when: 'Dec 17, 10:44 AM', title: 'The check fails, with the reason', body: 'Avow flags the exact lines: raw email and phone are going out without tokenization, which breaks D-014. It names the owner and suggests the fix.', hot: true },
  { when: 'Dec 18, 9:15 AM', title: 'The developer takes the fix', body: 'The developer applies the suggestion in the code host. The check passes and the change merges. The vendor only ever sees tokens.' },
  { when: 'Fri Dec 18, 5:00 PM', title: 'The owner gets a report', body: "The decision owner doesn't read pull requests. They get one short report: what broke, what was stopped, and which decision is drifting and needs their call." },
];

export const trio = [
  { title: 'Owners own the call', body: 'Every decision has a named owner. When a decision has to bend, the owner approves the exception.' },
  { title: 'Developers stay put', body: "In the code host, Avow is one check and one comment. There's no new app to open." },
  { title: 'Every flag shows its source', body: 'Each flag points to the decision, where it came from and the lines that break it.' },
];

export type FeatureIcon = 'ledger' | 'check' | 'search' | 'confirm' | 'mail' | 'lock';
export interface Feature { icon: FeatureIcon; built: boolean; title: string; body: string }
export const features: Feature[] = [
  { icon: 'ledger', built: true, title: 'Decision ledger', body: "Your team's decisions in plain Markdown, each with an owner and its sources, kept next to your code." },
  { icon: 'check', built: true, title: 'Pull request checks', body: 'Every change, from a person or an agent, checked before merge. A break names the decision and the lines.' },
  { icon: 'search', built: true, title: 'Ask why', body: 'Ask why the system works the way it does and get the decision, its owner and its sources.' },
  { icon: 'confirm', built: false, title: 'Decisions found for you', body: 'Avow will find decisions in your docs, tickets and pull request history, and ask an owner to confirm each one.' },
  { icon: 'mail', built: false, title: 'Drift reports', body: "A weekly note to each owner: what broke, what was stopped and what's being worked around." },
  { icon: 'lock', built: false, title: 'Runs where your code is', body: 'Being designed to run in your own cloud account, so code and documents stay with you.' },
];

export const security = [
  { kind: 'Data egress', title: 'PII leaves only through tokenization', body: 'A change that sends raw customer fields to any outside service fails the check.' },
  { kind: 'Network boundary', title: 'Outbound calls go through the egress proxy', body: 'A new direct HTTP client in a payments service fails the check, wherever it was added.' },
  { kind: 'Dependencies', title: 'Only approved libraries touch card data', body: 'An agent that pulls in a new package for a card-handling module gets stopped and told why.' },
];

export const statusNow = [
  'Decisions written in plain Markdown compile into checks.',
  "Checks run on a pull request's changes and fail with the decision and the lines that break it.",
  'Rules decide, so the same change always gets the same answer.',
  'Ask why: search the ledger for the decision behind a piece of the system.',
];
export const statusNext = [
  'Finding decisions in your docs, tickets and history, confirmed by their owners.',
  'Comments and suggested fixes inside your code host.',
  'Following data across files and services.',
  'A small model that helps turn written decisions into rules. The rules still decide.',
  'Weekly owner reports, and running in your own cloud.',
];

export const tools = ['GitHub', 'GitLab', 'Bitbucket', 'Confluence', 'Notion', 'Google Docs', 'Jira', 'Linear', 'Slack', 'Microsoft Teams'];

export const compareCols = ['Human code review', 'Design docs and wiki', 'AI review bots'];
export const compareRows: { q: string; cells: string[]; us: string }[] = [
  { q: 'Knows why the system is built this way', cells: ['If the reviewer remembers', 'Yes, if someone finds the page', 'Only what is in the diff'], us: 'Yes, with sources' },
  { q: 'Looks at every pull request', cells: ['Yes', 'No', 'Yes'], us: 'Yes' },
  { q: 'Same answer every time', cells: ['No', 'Not a check', 'No'], us: 'Yes, rules decide' },
  { q: 'Tells the decision owner', cells: ['Rarely', 'No', 'No'], us: 'Weekly report (in development)' },
];

export const partnerFit = [
  'Your team has 20 to 200 engineers and uses AI coding tools.',
  'A broken decision is expensive for you: banking, payments, insurance or medical devices.',
  'You can share one repo and its design docs, and meet for 30 minutes every two weeks.',
];

export const faq = [
  { q: 'Does this replace our code host or code review?', a: 'No. Your code stays where it is and reviewers keep reviewing. Avow adds one check and one comment to the pull requests you already have.' },
  { q: "What if we never wrote our decisions down?", a: "Most teams didn't, formally. Today you write them as short Markdown files. Next, Avow will find them in pull request history, tickets and threads, and ask an owner to confirm each one before it starts checking." },
  { q: "Isn't this an AI chatbot on top of our code?", a: "No. Each decision becomes a rule, and rules decide whether a change passes, so the same change always gets the same answer. We're building a small model to help turn written decisions into rules, but the rules still make the call." },
  { q: 'How is this different from a security scanner?', a: "A scanner looks for known bad patterns, like a leaked key or a risky function. Avow checks the choices your own team made, like where customer data may go. Use both." },
  { q: 'What happens when a decision should change?', a: 'The owner revises it with a reason. The old version stays in history, so you can see what changed and when.' },
  { q: 'Where does our code go?', a: "We're designing Avow to run in your own cloud account or data center. With each design partner, we agree on where it runs before we look at any code." },
];
