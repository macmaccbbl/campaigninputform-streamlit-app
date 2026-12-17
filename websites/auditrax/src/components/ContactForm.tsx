'use client';

import {useRef, useState, type FormEvent} from 'react';
import {useTranslations} from 'next-intl';
import {Check} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import {site} from '@/site.config';

type Field = 'name' | 'company' | 'email' | 'interest' | 'message' | 'consent';
const order: Field[] = ['name', 'company', 'email', 'interest', 'message', 'consent'];
const interestKeys = ['offers.integration', 'offers.controls', 'capabilities.teams', 'capabilities.assessment', 'capabilities.data'] as const;

export function ContactForm() {
  const t = useTranslations('contact');
  const tr = useTranslations();
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [sentName, setSentName] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  function validate(form: HTMLFormElement) {
    const data = new FormData(form);
    const value = (k: string) => String(data.get(k) ?? '').trim();
    const next: Partial<Record<Field, boolean>> = {
      name: !value('name'),
      company: !value('company'),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value('email')),
      interest: !value('interest'),
      message: value('message').length < 20,
      consent: data.get('consent') !== 'on'
    };
    return next;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const next = validate(form);
    setErrors(next);
    const first = order.find((f) => next[f]);
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    // UAT draft: nothing is sent. Connect an email service or CRM here before launch.
    setSentName(String(new FormData(form).get('name')).trim());
    requestAnimationFrame(() => successRef.current?.focus());
  }

  function reset() {
    setSentName(null);
    setErrors({});
    requestAnimationFrame(() => {
      formRef.current?.reset();
      (formRef.current?.elements.namedItem('name') as HTMLElement | null)?.focus();
    });
  }

  if (sentName !== null) {
    return (
      <div className="success" ref={successRef} tabIndex={-1} role="status" aria-live="polite">
        <span className="success-icon" aria-hidden="true"><Check size={28} /></span>
        <h2 className="h2">{t('successTitle')}</h2>
        <p>{t('successBody', {name: sentName})}</p>
        {site.uat && <p className="form-uat">{t('successUat', {email: site.email})}</p>}
        <button type="button" className="btn btn-outline" onClick={reset}>{t('again')}</button>
      </div>
    );
  }

  const err = (f: Field) => (errors[f] ? {'aria-invalid': true as const, 'aria-describedby': `e-${f}`} : {});
  const errorText = (f: Field) => errors[f] && <p className="field-error" id={`e-${f}`}>{t(`errors.${f}`)}</p>;
  const req = <span className="req" aria-hidden="true"> *</span>;

  return (
    <form ref={formRef} className="form" noValidate onSubmit={onSubmit}>
      <p className="form-note-top">{t('required')}</p>
      <div className="field">
        <label htmlFor="f-name">{t('name')}{req}</label>
        <input id="f-name" name="name" type="text" autoComplete="name" required {...err('name')} />
        {errorText('name')}
      </div>
      <div className="field">
        <label htmlFor="f-company">{t('company')}{req}</label>
        <input id="f-company" name="company" type="text" autoComplete="organization" required {...err('company')} />
        {errorText('company')}
      </div>
      <div className="field">
        <label htmlFor="f-email">{t('email')}{req}</label>
        <input id="f-email" name="email" type="email" autoComplete="email" required {...err('email')} />
        {errorText('email')}
      </div>
      <div className="field">
        <label htmlFor="f-phone">{t('phone')}</label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="field field-wide">
        <label htmlFor="f-interest">{t('interest')}{req}</label>
        <select id="f-interest" name="interest" required defaultValue="" {...err('interest')}>
          <option value="" disabled>{t('interestPlaceholder')}</option>
          {interestKeys.map((k) => (
            <option key={k} value={k}>{tr(`${k}.title`)}</option>
          ))}
          <option value="unsure">{t('interestOther')}</option>
        </select>
        {errorText('interest')}
      </div>
      <div className="field field-wide">
        <label htmlFor="f-message">{t('message')}{req}</label>
        <textarea id="f-message" name="message" rows={5} required {...err('message')} />
        {errorText('message')}
      </div>
      <div className="consent-block">
        <div className="consent">
          <input id="f-consent" name="consent" type="checkbox" required {...err('consent')} />
          <label htmlFor="f-consent">
            {t.rich('consent', {link: (chunks) => <Link href="/privacy">{chunks}</Link>})}
            {req}
          </label>
        </div>
        {errorText('consent')}
      </div>
      <div className="form-foot">
        <button type="submit" className="btn btn-primary">{t('submit')}</button>
        {site.uat && <p className="form-uat">{t('uatNote')}</p>}
      </div>
    </form>
  );
}
