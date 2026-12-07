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

/** who and what the site is about, for search engines (schema.org) */
export function siteGraph() {
  const linkedin = site.links.find((l) => l.href.includes('linkedin.com'))?.href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${site.url}/#person`,
        name: site.name,
        alternateName: 'Mészáros Dávid',
        jobTitle: 'Website & Web Application Developer',
        url: `${site.url}/`,
        email: `mailto:${site.email}`,
        image: `${site.url}/portrait.jpg`,
        address: { '@type': 'PostalAddress', addressLocality: 'Budapest', addressCountry: 'HU' },
        sameAs: [linkedin, site.github, site.facebook].filter(Boolean),
        knowsLanguage: ['en', 'hu'],
        knowsAbout: [
          'Website development',
          'Web application development',
          'Web design',
          'Full-stack development',
          'Search engine optimization',
          'E-commerce',
          'Enterprise software',
          'Software architecture',
          'Java',
          'Spring Boot',
          'Angular',
          'React',
          'TypeScript',
          'PostgreSQL',
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${site.url}/#service`,
        name: `${site.name} — Website & web application development`,
        description:
          'Website and web application development in Budapest: business websites, landing pages, webshops and custom web apps, designed and built end to end.',
        url: `${site.url}/`,
        email: site.email,
        image: site.url + site.ogImage,
        founder: { '@id': `${site.url}/#person` },
        address: { '@type': 'PostalAddress', addressLocality: 'Budapest', addressCountry: 'HU' },
        areaServed: [
          { '@type': 'Country', name: 'Hungary' },
          { '@type': 'Place', name: 'Europe' },
        ],
        // schema.org: languages belong on a ContactPoint, service names in an OfferCatalog
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: site.email,
          availableLanguage: ['English', 'Hungarian'],
        },
        knowsAbout: ['Website development', 'Web application development', 'Web design', 'Webshop development', 'Technical SEO'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Website & web application development',
          itemListElement: [
            ['Website development', 'Business websites and landing pages, designed and built from scratch: fast, mobile-first and search-friendly.'],
            ['Web application development', 'Custom web apps: customer portals, booking and admin systems, dashboards and internal tools.'],
            ['Webshop development', 'Online shops built around how the business sells.'],
            ['UI/UX & web design', 'Interface and website design made with the front-end build in view.'],
            ['Website modernization', 'Redesigning and rebuilding dated websites and legacy web systems.'],
            ['System integration & APIs', 'Connecting websites and web apps with ERP, CRM, billing and other systems.'],
          ].map(([name, description]) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name, description, serviceType: name, provider: { '@id': `${site.url}/#person` } },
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
    founder: { '@id': `${site.url}/#person` },
    email: site.email,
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
 * the website only. The full graph (the person, the services) stays on the portfolio pages.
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
        author: { '@type': 'Person', '@id': `${site.url}/#person`, name: site.name, url: `${site.url}/portfolio/` },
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
