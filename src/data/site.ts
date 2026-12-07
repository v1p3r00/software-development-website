export const site = {
  name: 'David Mészáros',
  /** the publication: the news pages' titles, og:site_name and the publisher in structured data */
  brand: 'SoftwareDevelopment.hu',
  monogram: 'DM',
  url: 'https://softwaredevelopment.hu',
  domain: 'softwaredevelopment.hu',
  github: 'https://github.com/v1p3r00',
  facebook: 'https://www.facebook.com/profile.php?id=61594757618918',
  // Meta app id for the fb:app_id tag (optional; only Facebook's link insights use it). Create one at developers.facebook.com → My Apps.
  fbAppId: '',
  ogImage: '/og.png',
  email: 'meszarosdavid@softwaredevelopment.hu',
  // the contact form posts to Web3Forms, which mails it to the address above.
  // The access key is public by design: it can only deliver to that address.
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
  links: [
    { label: 'LinkedIn', short: 'IN', href: 'https://www.linkedin.com/in/meszdav' },
    { label: 'Email', short: 'EM', href: 'mailto:meszarosdavid@softwaredevelopment.hu' },
  ],
  sections: ['home', 'projects', 'services', 'interactive', 'about', 'stack', 'contact'] as const,
};

export type SectionId = (typeof site.sections)[number];
