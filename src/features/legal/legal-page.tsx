import type { ReactNode } from 'react';
import { Page, PageTitle } from '../../shared/layout';

export const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="space-y-3 border-t border-line py-8">
    <h2 className="font-serif text-2xl">{title}</h2>
    {children}
  </section>
);

export const List = ({ items }: { items: ReactNode[] }) => (
  <ul className="list-disc space-y-2 pl-5 marker:text-(--icon-fill)">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

export const Email = () => (
  <a href="mailto:official.sintachat@gmail.com" className="font-semibold break-words text-brand hover:text-brand-hover">
    official.sintachat@gmail.com
  </a>
);

export const LegalPage = ({ title, intro, children }: { title: string; intro: string; children: ReactNode }) => (
  <Page>
    <PageTitle title={title}>{intro}</PageTitle>
    <p className="mb-8 text-sm text-muted">
      In effect since <time dateTime="2026-12-27">December 27, 2026</time>
    </p>
    {children}
  </Page>
);
