import type { ReactNode } from 'react';

type SectionHeadProps = { tag: string; title: string; lead: ReactNode };

/** Cabeçalho padrão das seções: etiqueta, título e texto de apoio. */
export default function SectionHead({ tag, title, lead }: SectionHeadProps) {
  return (
    <div className="head reveal">
      <p className="tag">{tag}</p>
      <h2>{title}</h2>
      <p className="lead">{lead}</p>
    </div>
  );
}
