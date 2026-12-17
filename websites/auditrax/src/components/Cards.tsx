import {useTranslations} from 'next-intl';
import {Check, ChartColumn, Database, ShieldCheck, Users, Zap, type LucideIcon} from 'lucide-react';

export const offerKeys = ['integration', 'controls'] as const;
export const capabilityKeys = ['teams', 'assessment', 'data'] as const;
export const stepKeys = ['discovery', 'phase1', 'handover'] as const;

const offerIcons: Record<(typeof offerKeys)[number], LucideIcon> = {integration: Database, controls: ShieldCheck};
const capabilityIcons: Record<(typeof capabilityKeys)[number], LucideIcon> = {teams: Users, assessment: Zap, data: ChartColumn};

export function SectionHead({eyebrow, title, lead, id}: {eyebrow: string; title: string; lead?: string; id: string}) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="h2">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export function ServiceCard({id}: {id: (typeof offerKeys)[number]}) {
  const t = useTranslations(`offers.${id}`);
  const Icon = offerIcons[id];
  const items = t.raw('items') as string[];
  return (
    <article className="card card-service">
      <span className="card-icon" aria-hidden="true"><Icon size={22} /></span>
      <h3 className="h3">{t('title')}</h3>
      <p className="card-summary">{t('summary')}</p>
      <ul className="checklist">
        {items.map((item) => (
          <li key={item}><Check size={18} aria-hidden="true" />{item}</li>
        ))}
      </ul>
    </article>
  );
}

export function CapabilityCard({id, detailed = false}: {id: (typeof capabilityKeys)[number]; detailed?: boolean}) {
  const t = useTranslations(`capabilities.${id}`);
  const Icon = capabilityIcons[id];
  return (
    <article className="card card-capability">
      <span className="card-icon" aria-hidden="true"><Icon size={22} /></span>
      <h3 className="h3">{t('title')}</h3>
      <p className="card-tagline">{t('tagline')}</p>
      {detailed && <p className="card-body">{t('body')}</p>}
    </article>
  );
}

export function StepCard({id, index}: {id: (typeof stepKeys)[number]; index: number}) {
  const t = useTranslations(`steps.${id}`);
  return (
    <li className="card card-step">
      <span className="step-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <h3 className="h3">{t('title')}</h3>
      <p className="step-body">{t('body')}</p>
    </li>
  );
}
