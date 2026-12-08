/**
 * SEO helpers shared by the app (useSeo) and the build step (scripts/seo.ts).
 * Kept free of DOM, React and Vite APIs so both can import it.
 */
import { site } from '../data/site.ts';
import { isoWithZone } from '../content/frontmatter.ts';

/** trims to ~155 characters on a word boundary, for meta descriptions */
export function clip(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.—–-]+$/, '')}…`;
}

/** what the site offers, for search engines (schema.org): the brand and its services, no person */
export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${site.url}/#service`,
        name: site.brand,
        description: 'Websites, web applications, mobile apps and brand identity design: planned, designed and built end to end.',
        url: `${site.url}/services/`,
        image: site.url + site.ogImage,
        parentOrganization: { '@id': `${site.url}/#publisher` },
        address: { '@type': 'PostalAddress', addressLocality: 'Budapest', addressCountry: 'HU' },
        areaServed: [
          { '@type': 'Country', name: 'Hungary' },
          { '@type': 'Country', name: 'Slovakia' },
          { '@type': 'Place', name: 'Europe' },
        ],
        // no email or phone: enquiries go through the form on the services page
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          url: `${site.url}/services/#contact`,
          availableLanguage: ['English', 'Hungarian', 'Slovak'],
        },
        knowsAbout: ['Website development', 'Web application development', 'Mobile app development', 'Brand identity design', 'Technical SEO'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services',
          itemListElement: [
            ['Website development', 'Company websites, landing pages and webshops: fast, mobile-first and easy to find.'],
            ['Web application development', 'Customer portals, booking and admin systems, dashboards and internal tools.'],
            ['Mobile app development', 'iOS and Android apps from one shared code base, with the back end and admin they need.'],
            ['Brand identity design', 'Logo, colours, type and the rules for using them, on screen and in print.'],
          ].map(([name, description]) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name, description, serviceType: name, provider: { '@id': `${site.url}/#service` } },
          })),
        },
      },
      publisherNode(),
      websiteNode(),
    ],
  };
}

/** the news site as a publisher: the publisher of every article */
function publisherNode() {
  return {
    '@type': 'NewsMediaOrganization',
    '@id': `${site.url}/#publisher`,
    name: site.brand,
    url: `${site.url}/`,
    logo: { '@type': 'ImageObject', url: `${site.url}/icon-512.png`, width: 512, height: 512 },
    sameAs: [site.facebook],
  };
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: `${site.url}/`,
    name: site.brand,
    alternateName: site.domain,
    inLanguage: ['en', 'hu', 'sk'],
    publisher: { '@id': `${site.url}/#publisher` },
  };
}

/**
 * The structured data of the news pages (front page, rubrics, articles): the publisher and
 * the website only. The full graph (the services) is on the services page.
 */
export function newsGraph() {
  return { '@context': 'https://schema.org', '@graph': [publisherNode(), websiteNode()] };
}

export interface ArticleLdInput {
  url: string;
  title: string;
  description: string;
  /** `2026-12-07 18:45`, Budapest time */
  date: string;
  updated?: string;
  lang: string;
  tags: string[];
  /** paths under the site (the photo first), made absolute here */
  images: string[];
  /** a news brief (NewsArticle) rather than a long-form article */
  news: boolean;
  /** the rubric's name */
  section: string;
  /** the trail above the article: front page, rubric */
  crumbs: { name: string; url: string }[];
}

/** NewsArticle (briefs) or Article (long-form), with its breadcrumb trail */
export function articleLd(a: ArticleLdInput) {
  const images = [...new Set(a.images)].map((src) => (src.startsWith('http') ? src : site.url + src));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': a.news ? 'NewsArticle' : 'Article',
        '@id': `${a.url}#article`,
        headline: a.title.length > 110 ? `${a.title.slice(0, 109)}…` : a.title,
        description: a.description,
        datePublished: isoWithZone(a.date),
        dateModified: isoWithZone(a.updated ?? a.date),
        inLanguage: a.lang,
        articleSection: a.section,
        keywords: a.tags.join(', '),
        url: a.url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': a.url },
        image: images.length ? images : [site.url + site.ogImage],
        isAccessibleForFree: true,
        author: { '@type': 'Organization', '@id': `${site.url}/#publisher`, name: site.brand, url: `${site.url}/` },
        publisher: { '@id': `${site.url}/#publisher` },
        isPartOf: { '@id': `${site.url}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [...a.crumbs, { name: a.title, url: a.url }].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
      },
    ],
  };
}
