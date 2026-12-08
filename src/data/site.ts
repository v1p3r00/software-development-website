export const site = {
  /** who the site presents as: the brand, never a person (no names, photos or email shown) */
  name: 'SoftwareDevelopment.hu',
  /** the publication: the news pages' titles, og:site_name and the publisher in structured data */
  brand: 'SoftwareDevelopment.hu',
  monogram: 'SD',
  url: 'https://softwaredevelopment.hu',
  domain: 'softwaredevelopment.hu',
  facebook: 'https://www.facebook.com/profile.php?id=61594757618918',
  // Meta app id for the fb:app_id tag (optional; only Facebook's link insights use it). Create one at developers.facebook.com → My Apps.
  fbAppId: '',
  ogImage: '/og.png',
  // no email address is shown anywhere: enquiries come only through the contact form.
  // The form posts to Web3Forms, which mails it to the inbox set up for the access key
  // (public by design: it can only deliver to that inbox).
  formEndpoint: 'https://api.web3forms.com/submit',
  // Cloudflare Worker: every GET adds one visit and returns { visitors: n }
  counterEndpoint: 'https://softwaredevelopment-counter.punkboy40.workers.dev/',
  // Cloudflare Worker behind the free website check (source: workers/site-check/worker.js)
  checkEndpoint: 'https://softwaredevelopment-site-check.punkboy40.workers.dev',
  formAccessKey: '6663fd0a-d3f1-4c91-b881-8ea938ffb30e',
  // Patreon page for the course's sample projects; set the real address here
  patreon: 'https://www.patreon.com/softwaredevelopment',
  // hides every Patreon button and link until the Patreon page is ready
  showPatreon: false,
  // the /effects "Get the source" buttons and the footer Patreon link (the Effects Pack tiers);
  // separate from showPatreon, which also switches on the course's sample-project offers
  showEffectsPatreon: false,
  build: '2026.09',
  version: 'v2.6',
  timezone: 'Europe/Budapest',
  /** other profiles shown next to the contact form and in the footer (none: the brand has only Facebook) */
  links: [] as { label: string; short: string; href: string }[],
  sections: ['home', 'projects', 'services', 'interactive', 'about', 'stack', 'contact'] as const,
};

export type SectionId = (typeof site.sections)[number];
