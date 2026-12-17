'use client';

import {useState} from 'react';

/* UAT: nothing is sent or stored. */
export function SignupForm({id}: {id: string}) {
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle');
  return (
    <form
      className="signup-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const input = e.currentTarget.elements.namedItem('email') as HTMLInputElement;
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
        setState(ok ? 'done' : 'error');
        if (!ok) input.focus();
      }}
    >
      <label className="sr-only" htmlFor={`${id}-email`}>Email address</label>
      <input id={`${id}-email`} name="email" type="email" placeholder="you@example.com" autoComplete="email"
        aria-invalid={state === 'error'} aria-describedby={`${id}-msg`} />
      <button className="btn" type="submit">Join the list</button>
      <p className="signup-msg" id={`${id}-msg`} role="status">
        {state === 'done' && "You're on the list. This is a UAT draft, so nothing was sent."}
        {state === 'error' && 'Enter an email address like you@example.com.'}
      </p>
    </form>
  );
}
