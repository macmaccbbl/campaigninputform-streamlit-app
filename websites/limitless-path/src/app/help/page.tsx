import Link from 'next/link';
import {meta} from '@/lib/meta';
import {shipping} from '@/lib/catalog';
import {site} from '@/site.config';
import {PageHead} from '@/components/PageHead';

export const metadata = meta('Help and FAQ', 'Delivery, returns, repairs, sizing and how this UAT draft works.', '/help/');

const faqs: {q: string; a: React.ReactNode}[] = [
  {q: 'How much is delivery?', a: <>Standard delivery is free on orders over ${shipping.freeOver}, otherwise ${shipping.standard}. Express is ${shipping.express}. Rates are placeholders for UAT.</>},
  {q: 'How do returns work?', a: <>You have 60 days from delivery to return anything, worn or not. <Link href="/repairs/">Read the returns policy</Link>.</>},
  {q: 'What does "repairs for life" cover?', a: <>Anything that fails from wear, for as long as you own the piece. <Link href="/repairs/">See how repairs work</Link>.</>},
  {q: 'Which size should I choose?', a: <>Each product page has fit notes, and the <Link href="/sizing/">size guide</Link> lists body measurements. Layers are cut to fit over a fleece.</>},
  {q: 'Why is a size greyed out?', a: <>It is sold out. Sold-out sizes stay visible so you know the range.</>},
  {q: 'Can I really buy something here?', a: <>Not yet. This is a UAT draft. Checkout runs through every step but takes no payment, and nothing you type is sent.</>},
  {q: 'Where is my bag saved?', a: <>In this browser only. Clearing your browser data, or using another device, starts a new bag.</>}
];

export default function Help() {
  return (
    <div className="page narrow">
      <PageHead eyebrow="Help" title="Help and FAQ" lead={<>Can&apos;t find your answer? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</>} />
      <div className="details-list faq">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
