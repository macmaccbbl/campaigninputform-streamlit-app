import Link from 'next/link';
import {products, sizeCharts} from '@/lib/catalog';
import {meta} from '@/lib/meta';
import {PageHead} from '@/components/PageHead';

export const metadata = meta('Size guide', 'Body measurements for Chapter 01 tops, layers, bottoms and the Waypoint Runner.', '/sizing/');

const titles = {tops: 'Tops and layers', bottoms: 'Bottoms', footwear: 'Footwear'} as const;

export default function Sizing() {
  return (
    <div className="page narrow">
      <PageHead eyebrow="Help" title="Size guide" lead="Measure over a thin base layer. If you are between sizes, go by the fit notes on each product page." />
      <nav className="toc" aria-label="On this page">
        {(Object.keys(titles) as (keyof typeof titles)[]).map((k) => <a key={k} href={`#${k}`}>{titles[k]}</a>)}
      </nav>
      {(Object.keys(titles) as (keyof typeof titles)[]).map((k) => {
        const chart = sizeCharts[k];
        return (
          <section key={k} id={k} className="prose-section" aria-labelledby={`${k}-title`}>
            <h2 id={`${k}-title`} className="display-3">{titles[k]}</h2>
            <p>{chart.note}</p>
            <div className="table-wrap" tabIndex={0} role="region" aria-labelledby={`${k}-title`}>
              <table>
                <thead><tr>{chart.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>{chart.rows.map((r) => <tr key={r[0]}>{r.map((cell, i) => i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <p className="fine">Applies to: {products.filter((p) => p.sizeChart === k).map((p, i, all) => (
              <span key={p.id}><Link href={`/shop/${p.id}/`}>{p.name}</Link>{i < all.length - 1 ? ', ' : ''}</span>
            ))}</p>
          </section>
        );
      })}
      <section className="prose-section" aria-labelledby="measure-title">
        <h2 id="measure-title" className="display-3">How to measure</h2>
        <ul className="plain-list">
          <li><b>Chest:</b> around the fullest part, under your arms.</li>
          <li><b>Waist:</b> around your natural waist, where trousers usually sit.</li>
          <li><b>Hip:</b> around the fullest part of your hips.</li>
          <li><b>Sleeve:</b> from the centre back of your neck, over the shoulder, to the wrist.</li>
          <li><b>Foot:</b> heel to longest toe, standing, at the end of the day.</li>
        </ul>
        <p className="fine">Placeholder measurements for UAT. Final grading comes from the pattern maker.</p>
      </section>
    </div>
  );
}
