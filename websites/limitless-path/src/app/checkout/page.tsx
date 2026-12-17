import {meta} from '@/lib/meta';
import {PageHead} from '@/components/PageHead';
import {CheckoutForm} from '@/components/checkout/CheckoutForm';

export const metadata = meta('Check out', 'Delivery details and a test order. Payments are turned off in this UAT draft.', '/checkout/');

export default function Checkout() {
  return (
    <div className="page">
      <PageHead eyebrow="Step 2 of 3" title="Check out" lead="Test checkout: payments are off, and nothing you type leaves your browser." />
      <CheckoutForm />
    </div>
  );
}
