import {meta} from '@/lib/meta';
import {PageHead} from '@/components/PageHead';
import {Confirmed} from '@/components/checkout/Confirmed';

export const metadata = meta('Order confirmed', 'Your test order is confirmed.', '/checkout/confirmed/');

export default function ConfirmedPage() {
  return (
    <div className="page">
      <PageHead eyebrow="Step 3 of 3" title="See you out there." lead="Your test order is confirmed. Here is what would happen next." />
      <Confirmed />
    </div>
  );
}
