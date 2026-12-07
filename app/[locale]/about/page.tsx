import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/site/JsonLd';
import { PageShell } from '@/components/site/PageShell';
import { getAboutCopy } from '@/lib/site/about';
import { ANDROID_STORE_AVAILABLE, APP_STORE_URL, IOS_STORE_AVAILABLE, LEGAL_OPERATOR, PLAY_STORE_URL, SITE_URL, SUPPORT_EMAIL, absoluteUrl, isLocale, localizedPath } from '@/lib/site/config';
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
            {ANDROID_STORE_AVAILABLE || IOS_STORE_AVAILABLE ? (
              <section>
                <h2>{copy.footer.product}</h2>
                {/* Editorial identity references, not homepage conversion buttons. */}
                {ANDROID_STORE_AVAILABLE ? <p><a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">{copy.download.playStore}</a></p> : null}
                {IOS_STORE_AVAILABLE ? <p><a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">{copy.download.appStore}</a></p> : null}
              </section>
            ) : null}
          </div>
        </div>
      </article>
    </PageShell>
  );
}
