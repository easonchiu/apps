import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../site';
import './style.css';

interface LegalPageProps {
  title: string;
  description: string;
  path: '/privacy' | '/terms';
  children: ReactNode;
}

const lastUpdated = {
  '/privacy': { date: '2026-11-26', label: 'November 26, 2026' },
  '/terms': { date: '2026-11-14', label: 'November 14, 2026' },
};

/** Gives both policies readable typography, consistent dates and canonical URLs. */
export default function LegalPage({ title, description, path, children }: LegalPageProps) {
  const revision = lastUpdated[path];
  return (
    <main className="legal-page">
      <title>{`${title} | ${site.name}`}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={`${site.url}${path}`} />
      <h1>{title}</h1>
      <p className="legal-date">Last updated: <time dateTime={revision.date}>{revision.label}</time></p>
      <article className="legal-content">{children}</article>
      <nav className="legal-links" aria-label="Legal information">
        <Link to="/privacy" aria-current={path === '/privacy' ? 'page' : undefined}>Privacy Policy</Link>
        <Link to="/terms" aria-current={path === '/terms' ? 'page' : undefined}>Terms of Service</Link>
      </nav>
    </main>
  );
}
