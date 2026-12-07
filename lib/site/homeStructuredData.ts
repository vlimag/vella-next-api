import {
  SITE_URL,
  LEGAL_OPERATOR,
  SUPPORT_EMAIL,
  absoluteUrl,
  type Locale,
} from '@/lib/site/config';
import { buildApplicationStructuredData } from './applicationStructuredData';

export function buildOrganizationStructuredData(locale: Locale) {
  return {
    '@context': 'https://schema.org', '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`, name: 'Vella', legalName: LEGAL_OPERATOR,
    url: SITE_URL, logo: `${SITE_URL}/icon-512.png`, email: 'hello@vella.one',
    publishingPrinciples: `${absoluteUrl(locale, '/about')}#editorial`,
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: SUPPORT_EMAIL, url: absoluteUrl(locale, '/support') },
  };
}

export function buildHomeStructuredData(locale: Locale, description: string, featureList: string[] = []) {
  return [
    buildOrganizationStructuredData(locale),
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Vella',
      url: absoluteUrl(locale),
      inLanguage: locale,
      description,
    },
    buildApplicationStructuredData(locale, description, featureList),
  ];
}
