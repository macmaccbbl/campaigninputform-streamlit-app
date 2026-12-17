import Link from 'next/link';
import {meta} from '@/lib/meta';
import {entryPoints, personas, stages, support} from '@/lib/journey';
import {PageHead} from '@/components/PageHead';

export const metadata = meta('UAT journey map', 'The Limitless Path v1 shopper journey, with a link to test each step.', '/journey/');

export default function Journey() {
  return (
    <div className="page">
      <PageHead eyebrow="For UAT testers" title="Shopper journey v1"
        lead="Eight steps from first look to confirmed order. Open each step, try it on a phone and a laptop, and note anything that feels slow or unclear." />

      <section className="journey-block" aria-labelledby="entry-title">
        <h2 id="entry-title" className="display-3">Entry points</h2>
        <ul className="entry-list">
          {entryPoints.map((e) => (
            <li key={e.name}>
              <b>{e.name}</b>
              <span>{e.detail}</span>
              <Link href={e.lands}>Lands on: {e.landsLabel}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="journey-block" aria-labelledby="stages-title">
        <h2 id="stages-title" className="display-3">Steps</h2>
        <ol className="stage-list">
          {stages.map((s) => (
            <li key={s.n} className="stage-card">
              <p className="stage-n">{s.n}</p>
              <h3>{s.name}</h3>
              <p className="stage-page">{s.page} <code>{s.path}</code></p>
              <dl>
                <dt>Shopper wants to</dt><dd>{s.goal}</dd>
                <dt>Key moments</dt><dd><ul>{s.moments.map((m) => <li key={m}>{m}</li>)}</ul></dd>
                <dt>Next step</dt><dd>{s.next}</dd>
                <dt>Guardrails</dt><dd><ul>{s.guardrails.map((m) => <li key={m}>{m}</li>)}</ul></dd>
              </dl>
              <Link className="btn btn-line btn-small" href={s.path}>Test this step</Link>
            </li>
          ))}
        </ol>
      </section>

      <div className="journey-two">
        <section className="journey-block" aria-labelledby="support-title">
          <h2 id="support-title" className="display-3">Support, at any step</h2>
          <ul className="support-list">{support.map((s) => <li key={s.path}><Link href={s.path}>{s.name}</Link></li>)}</ul>
        </section>
        <section className="journey-block" aria-labelledby="personas-title">
          <h2 id="personas-title" className="display-3">Who we designed for</h2>
          <ul className="persona-list">
            {personas.map((p) => <li key={p.name}><b>{p.name}</b><p>{p.who}</p><p><i>Needs:</i> {p.needs}</p></li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}
