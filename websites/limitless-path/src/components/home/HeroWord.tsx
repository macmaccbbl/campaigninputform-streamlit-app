'use client';

import {useEffect, useRef} from 'react';

/* The giant wordmark: "limitless" at full width (150%) fitted edge to edge, "path" squeezed narrow (50%).
   Measured once the display face has loaded, then stretched open once. */
export function HeroWord() {
  const wrap = useRef<HTMLDivElement>(null);
  const w1 = useRef<HTMLSpanElement>(null);
  const w2 = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = wrap.current!, a = w1.current!, b = w2.current!;
    const fit = () => {
      a.style.display = 'inline-block';
      a.style.fontSize = '100px';
      const prev = a.style.animation;
      a.style.animation = 'none';
      const w = a.getBoundingClientRect().width;
      a.style.animation = prev;
      a.style.display = '';
      if (!w) return;
      const size = Math.floor(((100 * box.clientWidth) / w) * 0.995);
      a.style.fontSize = `${size}px`;
      b.style.fontSize = `${size}px`;
      box.classList.add('is-fit');
    };
    let lastW = window.innerWidth;
    const onResize = () => { if (window.innerWidth !== lastW) { lastW = window.innerWidth; fit(); } };
    fit();
    // next/font renames the family, so ask for the exact face the wordmark uses and refit once it arrives.
    const fonts = document.fonts;
    if (fonts) {
      const family = getComputedStyle(a).fontFamily;
      fonts.load(`850 100px ${family}`, 'limitlesspath').then(fit, () => {});
      fonts.addEventListener('loadingdone', fit);
    }
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      fonts?.removeEventListener('loadingdone', fit);
    };
  }, []);

  return (
    <div className="hero-word" ref={wrap} aria-hidden="true">
      <span className="hw hw-1" ref={w1}>limitless</span>
      <span className="hw hw-2" ref={w2}>path</span>
    </div>
  );
}
