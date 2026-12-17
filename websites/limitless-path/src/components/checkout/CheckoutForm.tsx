'use client';

import {useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useBag} from '@/components/bag/BagProvider';
import {money} from '@/lib/catalog';
import {methods, ORDER_KEY, shippingCost, type Method, type PlacedOrder} from '@/lib/order';
import {MiniLines, Totals} from './Summary';

/* UAT checkout: the form checks what you type, but nothing leaves the browser and
   no payment details are asked for. "Place test order" only shows the confirmation step. */

const fields = [
  {name: 'email', label: 'Email', type: 'email', auto: 'email', group: 'contact'},
  {name: 'firstName', label: 'First name', type: 'text', auto: 'given-name', group: 'delivery'},
  {name: 'lastName', label: 'Last name', type: 'text', auto: 'family-name', group: 'delivery'},
  {name: 'address', label: 'Address', type: 'text', auto: 'street-address', group: 'delivery'},
  {name: 'city', label: 'City', type: 'text', auto: 'address-level2', group: 'delivery'},
  {name: 'postcode', label: 'Postcode', type: 'text', auto: 'postal-code', group: 'delivery'}
] as const;
type FieldName = (typeof fields)[number]['name'] | 'country';
const countries = ['Australia', 'Singapore', 'Thailand', 'United Kingdom', 'United States', 'Vietnam'];

function check(name: FieldName, value: string) {
  const v = value.trim();
  if (!v) return name === 'country' ? 'Choose a country.' : `Enter your ${fields.find((f) => f.name === name)?.label.toLowerCase()}.`;
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter an email address like you@example.com.';
  return '';
}

export function CheckoutForm() {
  const {items, ready, subtotal, clear} = useBag();
  const router = useRouter();
  const [method, setMethod] = useState<Method>('standard');
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [placing, setPlacing] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);

  // After a failed submit, move focus to the error summary so screen readers hear it.
  useEffect(() => { if (attempt) summaryRef.current?.focus(); }, [attempt]);

  if (!ready) return <p className="loading" role="status">Loading your bag…</p>;
  if (!items.length && !placing) {
    return (
      <div className="empty-state">
        <p>Your bag is empty, so there is nothing to check out yet.</p>
        <div className="actions"><Link className="btn" href="/shop/">Shop Chapter 01</Link></div>
      </div>
    );
  }

  const field = (f: (typeof fields)[number]) => (
    <div className="field" key={f.name}>
      <label htmlFor={`co-${f.name}`}>{f.label}</label>
      <input id={`co-${f.name}`} name={f.name} type={f.type} autoComplete={f.auto}
        aria-invalid={Boolean(errors[f.name])} aria-describedby={errors[f.name] ? `co-${f.name}-err` : undefined}
        onBlur={(e) => errors[f.name] && setErrors({...errors, [f.name]: check(f.name, e.target.value)})} />
      {errors[f.name] && <p className="field-error" id={`co-${f.name}-err`}>{errors[f.name]}</p>}
    </div>
  );

  return (
    <form
      className="checkout-grid"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const found: Partial<Record<FieldName, string>> = {};
        for (const name of [...fields.map((f) => f.name), 'country'] as FieldName[]) {
          const el = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement;
          const msg = check(name, el.value);
          if (msg) found[name] = msg;
        }
        setErrors(found);
        const first = Object.keys(found)[0];
        if (first) {
          setAttempt((a) => a + 1);
          return;
        }
        const ship = shippingCost(subtotal, method);
        const order: PlacedOrder = {
          number: `LP-UAT-${Math.floor(1000 + Math.random() * 9000)}`,
          items: items.map(({id, c, size, qty}) => ({id, c, size, qty})),
          subtotal, shipping: ship, method, total: subtotal + ship
        };
        try { sessionStorage.setItem(ORDER_KEY, JSON.stringify(order)); } catch { /* ignore */ }
        setPlacing(true);
        clear();
        router.push('/checkout/confirmed/');
      }}
    >
      <div className="checkout-main">
        {Object.keys(errors).some((k) => errors[k as FieldName]) && (
          <div className="error-summary" tabIndex={-1} ref={summaryRef} role="alert">
            <h2>Check these before you go on</h2>
            <ul>
              {Object.entries(errors).filter(([, m]) => m).map(([name, m]) => (
                <li key={name}><a href={`#co-${name}`}>{m}</a></li>
              ))}
            </ul>
          </div>
        )}
        <fieldset className="co-section">
          <legend><span className="co-step">1</span> Contact</legend>
          {fields.filter((f) => f.group === 'contact').map(field)}
          <p className="fine">We would send your receipt here. In this UAT draft, nothing is sent.</p>
        </fieldset>
        <fieldset className="co-section">
          <legend><span className="co-step">2</span> Delivery address</legend>
          <div className="field-row">{fields.filter((f) => f.name === 'firstName' || f.name === 'lastName').map(field)}</div>
          {field(fields[3])}
          <div className="field-row">{field(fields[4])}{field(fields[5])}</div>
          <div className="field">
            <label htmlFor="co-country">Country</label>
            <select id="co-country" name="country" autoComplete="country-name" defaultValue=""
              aria-invalid={Boolean(errors.country)} aria-describedby={errors.country ? 'co-country-err' : undefined}
              onChange={(e) => errors.country && setErrors({...errors, country: check('country', e.target.value)})}>
              <option value="" disabled>Choose a country</option>
              {countries.map((c) => <option key={c}>{c}</option>)}
            </select>
            {errors.country && <p className="field-error" id="co-country-err">{errors.country}</p>}
          </div>
        </fieldset>
        <fieldset className="co-section">
          <legend><span className="co-step">3</span> Delivery method</legend>
          <div className="radio-cards">
            {methods.map((m) => (
              <label key={m.key} className="radio-card">
                <input type="radio" name="method" value={m.key} checked={method === m.key} onChange={() => setMethod(m.key)} />
                <span><b>{m.label}</b><small>{m.eta}</small></span>
                <span className="radio-price">{shippingCost(subtotal, m.key) === 0 ? 'Free' : money(shippingCost(subtotal, m.key))}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="co-section">
          <legend><span className="co-step">4</span> Payment</legend>
          <div className="notice">
            <b>Payments are turned off in this UAT draft.</b>
            <p>No card or bank details are asked for or stored. Placing a test order shows the confirmation step, then empties your bag.</p>
          </div>
        </fieldset>
      </div>
      <aside className="summary" aria-labelledby="co-summary-title">
        <h2 id="co-summary-title">Your order</h2>
        <MiniLines items={items} />
        <Link className="text-link small" href="/bag/">Edit bag</Link>
        <Totals subtotal={subtotal} method={method} />
        <button className="btn btn-block" type="submit">Place test order</button>
        <p className="fine">By placing a test order you agree to the draft <Link href="/terms/">terms</Link>. See how we would handle your details in the <Link href="/privacy/">privacy notice</Link>.</p>
      </aside>
    </form>
  );
}
