type P = {className?: string};
const base = {viewBox: '0 0 24 24', 'aria-hidden': true, focusable: false, fill: 'none', stroke: 'currentColor', strokeWidth: 2} as const;

export const ArrowLeft = ({className}: P) => <svg {...base} className={className}><path d="M15 5 L8 12 L15 19" /></svg>;
export const ArrowRight = ({className}: P) => <svg {...base} className={className}><path d="M9 5 L16 12 L9 19" /></svg>;
export const Close = ({className}: P) => <svg {...base} className={className}><path d="M6 6 L18 18 M18 6 L6 18" /></svg>;
export const Menu = ({className}: P) => <svg {...base} className={className}><path d="M4 7 H20 M4 12 H20 M4 17 H20" /></svg>;
export const Route = ({className}: P) => <svg {...base} className={className}><path d="M3 18 C7 18 7 8 12 8 C16 8 15 14 18 14 C20 14 20 6 21 6" strokeLinecap="round" /></svg>;
