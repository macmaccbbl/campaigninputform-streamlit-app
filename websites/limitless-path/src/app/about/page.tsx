import Link from 'next/link';
import {meta} from '@/lib/meta';
import {site} from '@/site.config';
import {PageHead} from '@/components/PageHead';
import {Outfit} from '@/components/Art';

export const metadata = meta('Our story', 'Limitless Path makes a small range of clothes for days that start in the city and end on a ridge, released one chapter at a time.', '/about/');

export default function About() {
  return (
    <div className="page">
      <div className="about-grid">
        <div>
          <PageHead eyebrow="Our story" title="One kit, the long way round"
            lead="Limitless Path makes a small range of clothes for days that start in the city and end on a ridge." />
          <div className="prose">
            <p>Most of us do not live at the trailhead. We take a train, a bus or a scooter to get there, eat somewhere on the way back, and wear the same clothes for all of it. So we design one kit that works for the whole day, not just the steep part.</p>
            <h2 className="display-3">Released in chapters</h2>
            <p>Instead of seasons, we release in chapters. Each one is a small set of pieces built around one route. Chapter {site.chapter.number}, {site.chapter.name}, is eight pieces for a 21 km day with 2,000 metres of climbing.</p>
            <h2 className="display-3">Fewer materials, longer lives</h2>
            <p>We use a short list of fabrics: recycled nylon, merino blends and one fleece. Fewer materials means every piece can be repaired with the same parts, so we can promise to fix anything you buy from us for as long as you own it.</p>
            <p className="fine">Draft brand copy for UAT. The founders will replace it with their own story.</p>
          </div>
          <div className="actions">
            <Link className="btn" href="/shop/">Shop Chapter {site.chapter.number}</Link>
            <Link className="btn btn-line" href="/repairs/">Our repair promise</Link>
          </div>
        </div>
        <div className="about-art" aria-hidden="true">
          <Outfit top={['switchback-hoodie', 0]} bottom={['contour-cargo', 2]} shoes={['waypoint-runner', 1]} className="about-figure" />
        </div>
      </div>
    </div>
  );
}
