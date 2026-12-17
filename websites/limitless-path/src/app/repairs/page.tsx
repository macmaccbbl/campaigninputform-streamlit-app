import Link from 'next/link';
import {meta} from '@/lib/meta';
import {site} from '@/site.config';
import {PageHead} from '@/components/PageHead';

export const metadata = meta('Repairs and returns', 'Free repairs for as long as you own it, and 60 days to return, worn or not.', '/repairs/');

const steps = [
  {t: 'Tell us what broke', b: 'Email a photo and your order number, or the name of the piece if it was a gift.'},
  {t: 'Send it back', b: 'We email a prepaid label. Pack it in anything, it does not need the original bag.'},
  {t: 'We fix it', b: 'Zips, seams, tears, worn knees and delaminated tape. Most repairs take 10 working days.'},
  {t: 'Back on the trail', b: 'It comes back to you free. If it cannot be fixed, you get credit for a new one.'}
];

export default function Repairs() {
  return (
    <div className="page narrow">
      <PageHead eyebrow="Our promise" title="Repairs and returns" lead="Made to be worn out, then fixed. Everything in Chapter 01 is built so it can be mended." />
      <section className="prose-section" aria-labelledby="repair-title">
        <h2 id="repair-title" className="display-3">Repairs for life</h2>
        <ol className="steps">
          {steps.map((s, i) => <li key={s.t}><span className="step-n">{String(i + 1).padStart(2, '0')}</span><b>{s.t}</b><p>{s.b}</p></li>)}
        </ol>
        <p>Covered: anything that fails from wear, for as long as you own the piece. Not covered: damage from fire or chemicals, and changes made by someone else.</p>
      </section>
      <section className="prose-section" aria-labelledby="returns-title">
        <h2 id="returns-title" className="display-3">60 days to decide</h2>
        <p>Wear it outside. If it is not right, return it within 60 days of delivery, worn or not, for a refund to your original payment method. Returns are free for standard-size swaps.</p>
        <p>To start a return, email <a href={`mailto:${site.email}`}>{site.email}</a> with your order number.</p>
      </section>
      <div className="notice">
        <b>UAT draft</b>
        <p>Repair turnaround, coverage and return rules here are placeholders for the business to confirm. <Link href="/help/">Help and FAQ</Link></p>
      </div>
    </div>
  );
}
