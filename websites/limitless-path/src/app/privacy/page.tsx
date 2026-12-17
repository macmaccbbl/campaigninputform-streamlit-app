import {meta} from '@/lib/meta';
import {site} from '@/site.config';
import {Legal} from '@/components/Legal';

export const metadata = meta('Privacy', 'How Limitless Path would handle your personal details.', '/privacy/');

export default function Privacy() {
  return (
    <Legal title="Privacy notice" lead="What we would collect, why, and what you can ask us to do with it." sections={[
      {h: 'In this UAT draft', p: [
        'This site sends nothing to a server. Your bag is kept in your own browser (local storage), and a test order summary is kept for the browser session so the confirmation page can show it. The checkout form checks what you type but does not save or send it. There are no analytics or advertising cookies.'
      ]},
      {h: 'What we would collect after launch', p: [
        'Your name, email, delivery address and order history, so we can deliver orders, handle returns and repairs, and answer questions. Payment details would be handled by a payment provider and never stored by us.'
      ]},
      {h: 'Newsletter', p: ['Only if you ask to join. Every email would have a one-click unsubscribe link.']},
      {h: 'Your rights', p: [<>You could ask to see, correct or delete your details at any time by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.</>]}
    ]} />
  );
}
