import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {categoryOf, getProduct, looksWith, money, pad2, products} from '@/lib/catalog';
import {meta} from '@/lib/meta';
import {LookFigure} from '@/components/Art';
import {ArrowLeft, ArrowRight} from '@/components/Icons';
import {ProductBuy} from '@/components/shop/ProductBuy';
import {ProductCard} from '@/components/shop/ProductCard';

type Props = {params: Promise<{id: string}>};

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({id: p.id}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const p = getProduct((await params).id);
  if (!p) return {};
  return meta(p.name, `${p.name}, ${money(p.price)}. ${p.desc}`, `/shop/${p.id}/`);
}

export default async function ProductPage({params}: Props) {
  const p = getProduct((await params).id);
  if (!p) notFound();
  const index = products.indexOf(p);
  const prev = products[(index - 1 + products.length) % products.length];
  const next = products[(index + 1) % products.length];
  const cat = categoryOf(p);
  const onTrail = looksWith(p.id);

  return (
    <div className="page pdp">
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/shop/">Shop</Link></li>
          <li><Link href={`/shop/?category=${cat.key}`}>{cat.label}</Link></li>
          <li aria-current="page">{p.name}</li>
        </ol>
      </nav>

      <ProductBuy id={p.id}>
        <p className="viewer-index"><span>{pad2(index + 1)}</span> / {pad2(products.length)}</p>
        <h1 className="viewer-name">{p.name}</h1>
        <p className="viewer-price">{money(p.price)}</p>
        <p className="viewer-desc">{p.desc}</p>
      </ProductBuy>

      <nav className="pdp-pager" aria-label="More pieces">
        <Link href={`/shop/${prev.id}/`} rel="prev"><ArrowLeft className="inline-icon" /> {prev.name}</Link>
        <Link href={`/shop/${next.id}/`} rel="next">{next.name} <ArrowRight className="inline-icon" /></Link>
      </nav>

      <section className="pdp-details" aria-labelledby="details-title">
        <h2 id="details-title" className="display-3">Details</h2>
        <div className="details-list">
          <details open>
            <summary>Fit</summary>
            <p>{p.fit}</p>
            {p.sizeChart && <p><Link href={`/sizing/#${p.sizeChart}`}>Open the size guide</Link></p>}
          </details>
          <details>
            <summary>Materials</summary>
            <ul>{p.materials.map((m) => <li key={m}>{m}</li>)}</ul>
          </details>
          <details>
            <summary>Care</summary>
            <ul>{p.care.map((m) => <li key={m}>{m}</li>)}</ul>
          </details>
          <details>
            <summary>Repairs and returns</summary>
            <p>Free repairs for as long as you own it. Returns within 60 days, worn or not. <Link href="/repairs/">How it works</Link></p>
          </details>
        </div>
      </section>

      {onTrail.length > 0 && (
        <section className="pdp-trail" aria-labelledby="ontrail-title">
          <h2 id="ontrail-title" className="display-3">Seen on the trail</h2>
          <ul className="ontrail-list">
            {onTrail.map(({look, index: i}) => (
              <li key={look.name}>
                <LookFigure look={look} className="ontrail-figure" />
                <div>
                  <p className="look-place">km {look.km.toFixed(1)}, {look.elev.toLocaleString('en-US')} m</p>
                  <h3 className="look-name">{look.name}</h3>
                  <p className="look-note">{look.note}</p>
                  <Link className="look-btn" href={`/kit/?look=${i + 1}`}>Lay out this kit</Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="pdp-pairs" aria-labelledby="pairs-title">
        <h2 id="pairs-title" className="display-3">Wear it with</h2>
        <div className="grid-cards is-three">
          {p.pairs.map((id) => <ProductCard key={id} id={id} />)}
        </div>
      </section>
    </div>
  );
}
