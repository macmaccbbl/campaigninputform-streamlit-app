import {meta} from '@/lib/meta';
import {KitBuilder} from '@/components/KitBuilder';

export const metadata = meta('Build a kit', 'Lay out a whole kit from Chapter 01, piece by piece and colour by colour, then add it to your bag in one go.', '/kit/');

export default function Kit() {
  return (
    <div className="page kit-page">
      <KitBuilder />
    </div>
  );
}
