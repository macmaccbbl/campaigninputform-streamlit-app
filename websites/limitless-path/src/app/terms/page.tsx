import {meta} from '@/lib/meta';
import {Legal} from '@/components/Legal';

export const metadata = meta('Terms', 'Draft terms of sale for Limitless Path.', '/terms/');

export default function Terms() {
  return (
    <Legal title="Terms of sale" lead="The draft terms that would apply to orders once the shop opens." sections={[
      {h: 'This is a test site', p: ['Nothing on this UAT draft can be bought. Products, prices, stock and delivery times are placeholders and may change before launch.']},
      {h: 'Orders', p: ['An order would be accepted when we email a dispatch confirmation. If a piece sells out after you order, we would refund it in full.']},
      {h: 'Returns', p: ['You would have 60 days from delivery to return anything, worn or not, for a refund to your original payment method.']},
      {h: 'Repairs', p: ['We would repair anything that fails from wear, free, for as long as you own it. If a piece cannot be repaired, we would offer credit towards a replacement.']}
    ]} />
  );
}
