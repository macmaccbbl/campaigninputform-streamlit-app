import {redirect} from 'next/navigation';

// "/" sends visitors to the English home page. On Vercel, the redirects in vercel.json run
// first and send browsers set to Vietnamese to /vi/.
export default function RootPage() {
  redirect('/en/');
}
