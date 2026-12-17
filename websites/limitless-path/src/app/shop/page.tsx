import Link from 'next/link';
import {meta} from '@/lib/meta';
import {site} from '@/site.config';
import {PageHead} from '@/components/PageHead';
import {ShopGrid} from '@/components/shop/ShopGrid';

export const metadata = meta('Shop Chapter 01', 'All eight pieces of Chapter 01: Switchback. Shells, layers, trail pants and a road-to-trail runner.', '/shop/');

export default function Shop() {
  return (
    <div className="page">
      <PageHead eyebrow={`Chapter ${site.chapter.number}: ${site.chapter.name}`} title="Shop the chapter"
        lead="Eight pieces designed to be worn together, from the trailhead café to the summit. Tap a colour dot to see a piece in another colour." />
      <ShopGrid />
      <aside className="cross-links" aria-label="Other ways to shop">
        <Link className="cross-link" href="/lookbook/"><b>Not sure where to start?</b> See every piece on the trail in the lookbook.</Link>
        <Link className="cross-link" href="/kit/"><b>Shopping for a trip?</b> Lay out a whole kit and add it in one go.</Link>
        <Link className="cross-link" href="/sizing/"><b>Between sizes?</b> Check the size guide before you choose.</Link>
      </aside>
    </div>
  );
}
