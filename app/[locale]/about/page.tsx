import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/site/JsonLd';
import { PageShell } from '@/components/site/PageShell';
import { StoreLinks } from '@/components/site/StoreLinks';
import { getAboutCopy } from '@/lib/site/about';
import { LEGAL_OPERATOR, SITE_URL, SUPPORT_EMAIL, absoluteUrl, isLocale, localizedPath } from '@/lib/site/config';
import { getCopy } from '@/lib/site/content';
import { buildOrganizationStructuredData } from '@/lib/site/homeStructuredData';
import { localizedMetadata } from '@/lib/site/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getAboutCopy(locale);
  return localizedMetadata({ locale, title: copy.title, description: copy.description, path: '/about' });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = await getCopy(locale);
  const about = getAboutCopy(locale);
  return (
    <PageShell locale={locale} copy={copy} currentPath="/about">
      <JsonLd data={[
        buildOrganizationStructuredData(locale),
        { '@context': 'https://schema.org', '@type': 'AboutPage',
          '@id': `${absoluteUrl(locale, '/about')}#webpage`, url: absoluteUrl(locale, '/about'),
          name: about.title, description: about.description, inLanguage: locale,
          mainEntity: { '@id': `${SITE_URL}/#organization` }, about: { '@id': `${SITE_URL}/#app` },
        },
      ]} />
      <article className="legal-page shell">
        <header className="legal-hero">
          <p className="eyebrow">Vella</p>
          <h1>{about.title}</h1>
          <p className="legal-intro">{about.intro}</p>
          <p>{about.operator} <strong>{LEGAL_OPERATOR}</strong>.</p>
        </header>
        <div className="legal-layout">
          <aside className="legal-aside" aria-label={about.title}>
            <p><a href="#editorial">{about.editorialTitle}</a></p>
            <p><Link href={localizedPath(locale, '/support')}>{copy.footer.support}</Link></p>
            <p><Link href={localizedPath(locale, '/privacy')}>{copy.footer.privacy}</Link></p>
          </aside>
          <div className="legal-content">
            <section id="editorial"><h2>{about.editorialTitle}</h2><p>{about.editorialBody}</p></section>
            <section><h2>{about.scriptureTitle}</h2><p>{about.scriptureBody}</p></section>
            <section><h2>{about.correctionsTitle}</h2><p>{about.correctionsBody}</p><p><a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p></section>
            <section><h2>{copy.footer.product}</h2><StoreLinks copy={copy.download} /></section>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
