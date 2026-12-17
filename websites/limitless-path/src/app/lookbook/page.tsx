import Link from 'next/link';
import {looks, lookTotal, money} from '@/lib/catalog';
import {meta} from '@/lib/meta';
import {LookFigure} from '@/components/Art';
import {Trail} from '@/components/Trail';

export const metadata = meta('Lookbook', 'Walk Chapter 01 along a 21 km route: six looks from the trailhead to the summit and back into town.', '/lookbook/');

export default function Lookbook() {
  return (
    <>
      <Trail />
      <section className="band band-fog" aria-labelledby="all-looks">
        <div className="section-head">
          <div>
            <p className="eyebrow">All six looks</p>
            <h2 id="all-looks" className="display-2">Pick one and make it yours.</h2>
          </div>
          <Link className="btn btn-line" href="/kit/">Start from scratch</Link>
        </div>
        <ul className="look-grid">
          {looks.map((L, i) => (
            <li key={L.name}>
              <LookFigure look={L} className="look-grid-figure" />
              <p className="look-place">km {L.km.toFixed(1)}, {L.elev.toLocaleString('en-US')} m</p>
              <h3 className="look-name">{L.name}</h3>
              <p className="look-note">{L.note} Kit from {money(lookTotal(L))}.</p>
              <Link className="look-btn" href={`/kit/?look=${i + 1}`} aria-label={`Lay out the ${L.name} kit`}>Lay out this kit</Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
