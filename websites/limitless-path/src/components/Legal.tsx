import {PageHead} from '@/components/PageHead';

export type LegalSection = {h: string; p: React.ReactNode[]};

export function Legal({title, lead, sections}: {title: string; lead: string; sections: LegalSection[]}) {
  return (
    <div className="page narrow">
      <PageHead eyebrow="Legal" title={title} lead={lead} />
      <div className="notice"><b>Draft for legal review.</b><p>Not in force. Last updated 17 December 2026.</p></div>
      <div className="prose">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="display-3">{s.h}</h2>
            {s.p.map((para, i) => <p key={i}>{para}</p>)}
          </section>
        ))}
      </div>
    </div>
  );
}
