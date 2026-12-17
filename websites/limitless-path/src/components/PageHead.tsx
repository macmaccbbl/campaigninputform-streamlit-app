/* Inner-page heading: eyebrow, stretched display title, lead. */
export function PageHead({eyebrow, title, lead, children}: {eyebrow: string; title: string; lead?: React.ReactNode; children?: React.ReactNode}) {
  return (
    <header className="page-head">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="display-1">{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </header>
  );
}
