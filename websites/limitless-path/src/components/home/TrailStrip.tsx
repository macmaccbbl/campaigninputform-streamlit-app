import Link from 'next/link';
import {looks} from '@/lib/catalog';
import {LookFigure} from '@/components/Art';

/* Home teaser: the six lookbook looks standing on the route profile. */
export function TrailStrip() {
  const maxE = Math.max(...looks.map((l) => l.elev));
  const lift = (e: number) => 6 + (e / maxE) * 40; // % from the bottom
  const pts = looks.map((L, i) => [((i + 0.5) / looks.length) * 600, 100 - lift(L.elev)]);
  let d = `M0 ${pts[0][1]}`;
  pts.forEach(([x, y], i) => {
    const [px, py] = i ? pts[i - 1] : [0, pts[0][1]];
    const mx = (px + x) / 2;
    d += ` C${mx} ${py} ${mx} ${y} ${x} ${y}`;
  });
  d += ` C620 ${pts[pts.length - 1][1]} 600 ${pts[pts.length - 1][1]} 600 ${pts[pts.length - 1][1]}`;

  return (
    <div className="strip-scroll" tabIndex={0} role="region" aria-label="Six looks from the lookbook">
      <div className="strip">
        <svg className="strip-line" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={`${d} L600 100 L0 100 Z`} className="strip-area" />
          <path d={d} className="strip-path" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="strip-list">
        {looks.map((L, i) => (
          <li key={L.name} className="strip-look" style={{left: `${((i + 0.5) / looks.length) * 100}%`, bottom: `${lift(L.elev)}%`}}>
            <Link href={`/lookbook/#look-${i + 1}`} aria-label={`${L.name}, km ${L.km}, ${L.elev} metres`}>
              <LookFigure look={L} className="strip-figure" />
              <span className="strip-label"><b>{L.name}</b> km {L.km.toFixed(1)} · {L.elev.toLocaleString('en-US')} m</span>
            </Link>
          </li>
        ))}
        </ol>
      </div>
    </div>
  );
}
