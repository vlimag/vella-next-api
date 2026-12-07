import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/site/JsonLd';
import { PageShell } from '@/components/site/PageShell';
import { StoreLinks } from '@/components/site/StoreLinks';
import { BLOG_SLUGS, getPost, getRelatedPosts } from '@/lib/site/blog';
import { SITE_URL, absoluteUrl, isLocale, localizedPath } from '@/lib/site/config';
import { getCopy } from '@/lib/site/content';
import { localizedMetadata } from '@/lib/site/metadata';
import { UI_LABELS } from '@/lib/site/uiLabels';
import { getPrayerSpaceCopy } from '@/lib/site/prayerSpace';
import { getAboutCopy } from '@/lib/site/about';

export function generateStaticParams() {
  return BLOG_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const post = getPost(locale, slug);
  if (!post) return {};
  const copy = await getCopy(locale);
  const path = `/blog/${post.slug}`;
  return localizedMetadata({
    locale,
    title: post.title,
    description: post.description,
    path,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
    authors: ['Vella'],
    image: `${SITE_URL}${post.socialImage ?? '/og.png'}`,
    rssTitle: copy.blog.title,
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: value, slug } = await params;
  if (!isLocale(value)) notFound();
  const post = getPost(value, slug);
  if (!post) notFound();
  const copy = await getCopy(value);
  const path = `/blog/${post.slug}`;
  const articleUrl = absoluteUrl(value, path);
  const shareMessage = encodeURIComponent(`${post.title} — ${articleUrl}`);
  const shareSubject = encodeURIComponent(post.title);
  const prayerSpace = getPrayerSpaceCopy(value);
  const featureCta = post.cta ?? (post.slug === 'a-short-night-prayer-for-the-end-of-the-day' ? {
    eyebrow: prayerSpace.eyebrow,
    title: prayerSpace.promise.title,
    body: prayerSpace.promise.body,
    label: prayerSpace.primaryCta,
    path: '/features/prayer-space',
  } : post.slug === 'how-to-start-reading-the-bible-seven-day-plan' ? {
    eyebrow: copy.features[0]!.eyebrow,
    title: copy.features[0]!.title,
    body: copy.features[0]!.body,
    label: copy.nav.features,
    path: '/features',
  } : undefined);

  return (
    <PageShell locale={value} copy={copy} currentPath={path}>
      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt ?? post.publishedAt,
          articleSection: post.category,
          inLanguage: value,
          mainEntityOfPage: articleUrl,
          url: articleUrl,
          author: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Vella', url: absoluteUrl(value, '/about') },
          publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Vella', url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` } },
          image: `${SITE_URL}${post.socialImage ?? '/og.png'}`,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: copy.footer.home, item: absoluteUrl(value) },
            { '@type': 'ListItem', position: 2, name: copy.blog.title, item: absoluteUrl(value, '/blog') },
            { '@type': 'ListItem', position: 3, name: post.title, item: articleUrl },
          ],
        },
      ]} />
      <header className="subpage-hero article-hero">
        <div className="hero-ambient ambient-two"></div>
        <div className="shell subpage-hero-inner article-hero-inner">
          <div className="article-meta"><span>{post.category}</span><span>·</span><span>{post.dateLabel}</span><span>·</span><span>{post.readTime}</span></div>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          <p>{getAboutCopy(value).publisher}: <Link href={`${localizedPath(value, '/about')}#editorial`}>Vella</Link></p>
        </div>
      </header>
      <article className="article-body">
        <div className="shell article-layout">
          <aside className="article-aside">
            <Link href={localizedPath(value, '/blog')}>← {copy.blog.back}</Link>
            <div className="article-share">
              <p>{copy.blog.share}</p>
              <div className="article-share-links">
                <a href={`https://wa.me/?text=${shareMessage}`} target="_blank" rel="noreferrer" aria-label={`${copy.blog.share}: WhatsApp`}>WhatsApp</a>
                <a href={`mailto:?subject=${shareSubject}&body=${shareMessage}`} aria-label={`${copy.blog.share}: ${UI_LABELS[value].shareByEmail}`}>{UI_LABELS[value].shareByEmail}</a>
              </div>
            </div>
          </aside>
          <div className="article-prose">
            {post.editorialNote ? <p className="article-editorial-note">{post.editorialNote}</p> : null}
            <blockquote className="article-quote">{post.heroQuote}</blockquote>
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.numberedPractices ? <ol>{section.numberedPractices.map((practice) => <li key={practice}>{practice}</li>)}</ol> : null}
                {section.reflectionPrompts ? (
                  <div className="reflection-box"><ul>{section.reflectionPrompts.map((prompt) => <li key={prompt}>{prompt}</li>)}</ul></div>
                ) : null}
              </section>
            ))}
            {featureCta ? (
              <aside className="article-feature-cta">
                <p className="eyebrow">{featureCta.eyebrow}</p>
                <h2>{featureCta.title}</h2>
                <p>{featureCta.body}</p>
                <Link className="button button-dark" href={localizedPath(value, featureCta.path)}>{featureCta.label}<span aria-hidden="true">→</span></Link>
              </aside>
            ) : null}
            <nav className="article-related" aria-label={UI_LABELS[value].relatedArticles}>
              <h2>{UI_LABELS[value].relatedArticles}</h2>
              <ul>{getRelatedPosts(value, post.slug).map((related) => (
                <li key={related.slug}>
                  <Link href={localizedPath(value, `/blog/${related.slug}`)}>{related.title}<span aria-hidden="true"> →</span></Link>
                  <p>{related.description}</p>
                </li>
              ))}</ul>
            </nav>
            <aside className="article-install-cta">
              <p className="eyebrow">{copy.download.contextualEyebrow}</p>
              <h2>{copy.download.contextualTitle}</h2>
              <p>{copy.download.contextualBody}</p>
              <StoreLinks copy={copy.download} compact placement="blog-article" />
            </aside>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
