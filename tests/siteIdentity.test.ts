import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import { GET as llms } from '@/app/llms.txt/route';
import ArticlePage from '@/app/[locale]/blog/[slug]/page';
import { Footer } from '@/components/site/Footer';
import { getCopy } from '@/lib/site/content';
import { buildHomeStructuredData } from '@/lib/site/homeStructuredData';
import { LOCALES } from '@/lib/site/config';

const { renderToStaticMarkup } = createRequire(import.meta.url)('react-dom/server') as { renderToStaticMarkup: (node: unknown) => string };

describe('truthful localized publisher identity', () => {
  it.each(LOCALES)('renders an accessible %s About page and connects guides/footer to its editorial standards', async (locale) => {
    const { default: AboutPage, generateMetadata } = await import('@/app/[locale]/about/page');
    const prefix = locale === 'en' ? '' : `/${locale}`;
    const params = Promise.resolve({ locale });
    const markup = renderToStaticMarkup(await AboutPage({ params }));
    expect(markup).toContain('Madai Tecnologia LTDA');
    expect(markup).toContain('id="editorial"');
    expect(markup).toContain('href="mailto:support@vella.one"');
    expect(markup).toContain(`href="${prefix}/privacy"`);
    expect(markup).toContain('https://apps.apple.com/app/id6790616297');
    expect(markup).toContain('https://play.google.com/store/apps/details');
    expect(markup).not.toContain('vella-store-cta-home-download');
    expect(markup).toContain('href="https://play.google.com/store/apps/details?id=io.vella.app"');
    const data = [...markup.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gu)].flatMap(m => JSON.parse(m[1]));
    expect(data.find(x => x['@type'] === 'AboutPage')).toMatchObject({ url: `https://vella.one${prefix}/about`, mainEntity: { '@id': 'https://vella.one/#organization' } });
    expect(data.some(x => x['@type'] === 'Person')).toBe(false);
    const metadata = await generateMetadata({ params });
    expect(metadata.alternates?.canonical).toBe(`https://vella.one${prefix}/about`);
    expect(Object.keys(metadata.alternates?.languages ?? {})).toHaveLength(9);
    const footer = renderToStaticMarkup(Footer({ locale, copy: await getCopy(locale) }));
    expect(footer).toContain(`href="${prefix}/about"`);
    const article = renderToStaticMarkup(await ArticlePage({ params: Promise.resolve({ locale, slug: 'how-to-start-reading-the-bible-seven-day-plan' }) }));
    expect(article).toContain(`href="${prefix}/about#editorial"`);
    expect(article).toContain('"@id":"https://vella.one/#organization"');
    expect(article).toContain('"datePublished":"2026-10-04"');
  });

  it('connects the actual legal operator and editorial policy without invented profiles or reviews', () => {
    const data = buildHomeStructuredData('pt', 'Bíblia e oração');
    const org = data.find(x => x['@type'] === 'Organization');
    expect(org).toMatchObject({ legalName: 'Madai Tecnologia LTDA', publishingPrinciples: 'https://vella.one/pt/about#editorial' });
    expect(org).not.toHaveProperty('sameAs');
    const app = data.find(x => x['@type'] === 'MobileApplication');
    expect(app).toMatchObject({ sameAs: ['https://play.google.com/store/apps/details?id=io.vella.app', 'https://apps.apple.com/app/id6790616297'] });
    expect(app).not.toHaveProperty('aggregateRating');
  });

  it('includes all new canonical About pages in discovery without changing article dates', async () => {
    const entries = sitemap();
    for (const locale of LOCALES) {
      const prefix = locale === 'en' ? '' : `/${locale}`;
      expect(entries.find(x => x.url === `https://vella.one${prefix}/about`)).toMatchObject({ alternates: { languages: { en: 'https://vella.one/about', pt: 'https://vella.one/pt/about' } } });
    }
    expect(entries).toHaveLength(128);
    expect(await llms().text()).toContain('https://vella.one/about');
  });
});
