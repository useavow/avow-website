import { Player } from '../player/Player';

export function Hero() {
  return (
    <>
      <div className="wrap hero">
        <h1>Keep every change true to the decisions behind your system</h1>
        <p className="sub">
          Every pull request, from a person or an AI agent, checked against the decisions your team already made.
          When a change breaks one, Avow flags the exact lines and tells the decision owner before it merges.
        </p>
        <div className="row">
          <a className="btn r" href="#partner">Become a design partner</a>
          <a className="btn s" href="#story">See how it works</a>
        </div>
        <p className="note">Built for engineering teams in banking, fintech and medtech.</p>
      </div>
      <div className="wrap stagewrap">
        <Player brand="Avow" />
        <noscript><p className="lead">The example walkthrough needs JavaScript. The timeline below shows the same story.</p></noscript>
      </div>
    </>
  );
}
