import type {Metadata} from 'next';
import Link from 'next/link';
import {money, product} from '@/lib/catalog';
import {site} from '@/site.config';
import {Outfit} from '@/components/Art';
import {HeroWord} from '@/components/home/HeroWord';
import {TrailStrip} from '@/components/home/TrailStrip';
import {ProductViewer} from '@/components/shop/ProductViewer';
import {KitPreview} from '@/components/KitBuilder';
import {ArrowRight} from '@/components/Icons';

export const metadata: Metadata = {alternates: {canonical: '/'}};

/* Shoppable pins on the hero figure, placed in % of the figure box. */
const pins = [
  {id: 'ridge-shell', c: 0, x: 64, y: 22},
  {id: 'contour-cargo', c: 0, x: 63, y: 66},
  {id: 'waypoint-runner', c: 2, x: 36, y: 91}
];

const promises = [
  {title: 'Repairs for life', body: 'Torn shell, blown zip, worn-through knee. Send it back and we fix it for free, as long as you own it.'},
  {title: 'Fewer, better fabrics', body: 'Recycled nylon, merino blends and one fleece. Fewer materials means every piece can be mended.'},
  {title: '60 days to decide', body: "Wear it outside. If it isn't right, return it within 60 days, worn or not."}
];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <HeroWord />
        <div className="hero-figure">
          <Outfit top={['ridge-shell', 0]} bottom={['contour-cargo', 0]} shoes={['waypoint-runner', 2]} className="hero-outfit"
            label="Ridge Shell in Glacier, Contour Cargo in Moss and Waypoint Runner in Sand and Moss" />
          <ul className="pins" aria-label="Pieces in this look">
            {pins.map((pin) => {
              const p = product(pin.id);
              return (
                <li key={pin.id} style={{left: `${pin.x}%`, top: `${pin.y}%`}}>
                  <Link className="pin" href={`/shop/${pin.id}/`}>
                    <span className="pin-dot" aria-hidden="true" />
                    <span className="pin-label">{p.name} <span>{p.colors[pin.c].name}, {money(p.price)}</span></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="hero-copy">
          <p className="eyebrow">Chapter {site.chapter.number}: {site.chapter.name}</p>
          <h1 id="hero-title">Clothing for the long way round.</h1>
          <p>Shells, layers and runners for days that start in the city and end on a ridge.</p>
          <div className="actions">
            <Link className="btn" href="/shop/">Shop Chapter {site.chapter.number}</Link>
            <Link className="btn btn-line" href="/lookbook/">Walk the lookbook</Link>
          </div>
        </div>
        <dl className="hero-facts">
          <div><dt>Pieces</dt><dd>8</dd></div>
          <div><dt>Route</dt><dd>21 km</dd></div>
          <div><dt>Repairs</dt><dd>For life</dd></div>
        </dl>
      </section>

      <section className="band band-studio" aria-labelledby="viewer-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">The whole chapter</p>
            <h2 id="viewer-title" className="display-2">Eight pieces. One kit.</h2>
          </div>
          <Link className="text-link" href="/shop/">See them side by side <ArrowRight className="inline-icon" /></Link>
        </div>
        <ProductViewer />
      </section>

      <section className="band band-paper" aria-labelledby="strip-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">Lookbook</p>
            <h2 id="strip-title" className="display-2">Six looks, 21 km, one ridge.</h2>
            <p className="lead">We shot Chapter 01 the way it gets worn: from the trailhead café to the summit and back into town.</p>
          </div>
          <Link className="btn btn-line" href="/lookbook/">Walk the trail</Link>
        </div>
        <TrailStrip />
      </section>

      <section className="band band-fog split" aria-labelledby="kit-title">
        <div className="split-copy">
          <p className="eyebrow">Build a kit</p>
          <h2 id="kit-title" className="display-2">Lay it out the night before.</h2>
          <p className="lead">Swap each piece and colour on a flat-lay board, watch the total, then add the whole kit to your bag in one go.</p>
          <div className="actions"><Link className="btn" href="/kit/">Lay out your kit</Link></div>
        </div>
        <Link className="split-art" href="/kit/" tabIndex={-1} aria-hidden="true"><KitPreview /></Link>
      </section>

      <section className="band band-paper promises" aria-labelledby="promise-title">
        <h2 id="promise-title" className="display-2">Made to be worn out, then fixed.</h2>
        <ul className="promise-list">
          {promises.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.body}</p></li>)}
        </ul>
        <Link className="text-link" href="/repairs/">How repairs and returns work <ArrowRight className="inline-icon" /></Link>
      </section>
    </>
  );
}
