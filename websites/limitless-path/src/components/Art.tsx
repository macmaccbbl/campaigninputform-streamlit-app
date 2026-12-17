import {product, type Look} from '@/lib/catalog';
import {garmentSvg, outfitSvg, SHEEN_DEFS} from '@/lib/garments';

/* SVG markup comes from our own catalogue and drawing code, never from user input. */

export function Garment({id, c = 0, label, className = ''}: {id: string; c?: number; label?: string; className?: string}) {
  const p = product(id);
  return <span className={`art ${className}`} dangerouslySetInnerHTML={{__html: garmentSvg(p.type, p.colors[c], label)}} />;
}

export function Outfit({top, bottom, shoes, label, className = ''}: {top: [string, number]; bottom: [string, number]; shoes?: [string, number]; label?: string; className?: string}) {
  const part = ([id, c]: [string, number]) => ({type: product(id).type, colors: product(id).colors[c]});
  const svg = outfitSvg({top: part(top), bottom: part(bottom), shoe: shoes ? part(shoes) : null}, label);
  return <span className={`art ${className}`} dangerouslySetInnerHTML={{__html: svg}} />;
}

export function LookFigure({look, label, className}: {look: Look; label?: string; className?: string}) {
  return <Outfit top={look.top} bottom={look.bottom} shoes={look.shoes} label={label} className={className} />;
}

/* The shared studio-light gradient. Not display:none, so every browser can paint it. */
export function SvgDefs() {
  return <svg className="svg-defs" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{__html: `<defs>${SHEEN_DEFS}</defs>`}} />;
}
