import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="page narrow not-found">
      <p className="eyebrow">404</p>
      <h1 className="display-1">Off the map.</h1>
      <p className="lead">This page is not on the route. Head back to the trailhead or see the whole chapter.</p>
      <div className="actions">
        <Link className="btn" href="/">Back to the trailhead</Link>
        <Link className="btn btn-line" href="/shop/">Shop Chapter 01</Link>
      </div>
    </div>
  );
}
