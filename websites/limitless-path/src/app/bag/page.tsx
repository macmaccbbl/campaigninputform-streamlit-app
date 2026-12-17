import {meta} from '@/lib/meta';
import {PageHead} from '@/components/PageHead';
import {BagView} from '@/components/checkout/BagView';

export const metadata = meta('Your bag', 'Review sizes and quantities before you check out.', '/bag/');

export default function Bag() {
  return (
    <div className="page">
      <PageHead eyebrow="Step 1 of 3" title="Your bag" />
      <BagView />
    </div>
  );
}
